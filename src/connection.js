import uuid from 'uuid/v4';
import Websocket from 'ws';
import winston from 'winston';
import {CALL_MESSAGE, CALLERROR_MESSAGE, CALLRESULT_MESSAGE, SOCKET_TIMEOUT} from './constants';
import {getObjectValues} from './helpers';
import OCPPError, {ERROR_FORMATIONVIOLATION, ERROR_INTERNALERROR} from './ocppError';
import BaseCommand from './commands/BaseCommand';
import {traceContext} from './traceContext';

const isPlainJsonObject = (value) => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && typeof value.toJSON !== 'function';
};

class GenericCommand extends BaseCommand {
  constructor (command, values) {
    super(false, false, values);
    this.commandOcpp = command;
  }

  getCommandName () {
    return this.commandOcpp;
  }
}

export class Connection {
  constructor (socket, req = null) {
    this.socket = socket;
    this.req = req;
    this.requests = {};

    if (req) {
      this.url = req && req.url;
      const ip = req && ((req.connection && req.connection.remoteAddress) || req.headers['x-forwarded-for']);

      winston.info(`[OCPP] New connection from "${ip}", protocol "${socket.protocol}", url "${this.url}"`, {
        ip,
        protocol: socket.protocol,
        url: this.url
      });
    } else {
      this.url = 'SERVER';
      winston.info(`[OCPP] New connection to server`);
    }

    socket.on('message', (msg) => this.onMessage(msg));

    socket.on('error', (err) => {
      console.info(err);
    });
  }

  async onMessage (message) {
    let messageType, messageId, commandNameOrPayload, commandPayload, errorDetails;

    try {
      try {
        [messageType, messageId, commandNameOrPayload, commandPayload, errorDetails] = JSON.parse(message);
      } catch (err) {
        throw new Error(`Failed to parse message: "${message}", ${err.message}`);
      }

      const pendingRequest = messageType === CALLRESULT_MESSAGE || messageType === CALLERROR_MESSAGE
        ? this.requests[messageId]
        : undefined;
      const runInTraceContext = pendingRequest
        ? (fn) => traceContext().runAs(pendingRequest[2], fn)
        : (fn) => traceContext().runNew(fn);

      await runInTraceContext(async () => {
      switch (messageType) {
        case CALL_MESSAGE:
          // request
          winston.info(`[OCPP] Received message: ${message}`, {
            url: this.url,
            message
          });

          let commandRequest, responseData, responseObj;
          try {
            commandRequest = new GenericCommand(commandNameOrPayload, commandPayload);
          } catch (err) {
            // send error if payload didn't pass the validation
            return await this.sendError(messageId, new OCPPError(ERROR_FORMATIONVIOLATION, err.message));
          }

          try {
            responseData = await this.onRequest(commandRequest);
            responseObj = commandRequest.createResponse(responseData);
          } catch (err) {
            return await this.sendError(messageId, err);
          }

          try {
            await this.sendMessage(messageId, responseObj, CALLRESULT_MESSAGE);
          } catch (err) {
            await this.onResponseError(commandRequest, responseObj, err);
          }
          break;
        case CALLRESULT_MESSAGE:
          // response
          winston.info(`[OCPP] Received response: ${message}`, {
            url: this.url,
            message
          });

          const request = this.requests[messageId];
          if (!request) {
            throw new Error(`Response for unknown message ${messageId} @ ${this.url} ${message}`);
          }
          delete this.requests[messageId];

          if (!Array.isArray(request) || request.length <= 0) {
            throw new Error(`Response for unknown message ${messageId} @ ${this.url} ${message}. The callback array is invalid`);
          }
          const [responseCallback] = request;
          if (!responseCallback) {
            throw new Error(`Response for unknown message ${messageId} @ ${this.url} ${message}`);
          }

          responseCallback(commandNameOrPayload);
          break;
        case CALLERROR_MESSAGE:
          // error response
          winston.info(`[OCPP] Received error: ${message}`, {
            url: this.url,
            message
          });

          if (!this.requests[messageId]) {
            throw new Error(`Response for unknown message ${messageId} @ ${this.url} ${message}`);
          }
          const [, onRejectResponse] = this.requests[messageId];
          delete this.requests[messageId];

          onRejectResponse(new OCPPError(commandNameOrPayload, commandPayload, errorDetails));
          break;
        default:
          throw new Error(`Wrong message type ${messageType} @ ${this.url} ${message}`);
      }
      });
    } catch (e) {
      this.onError(message, e);
    }
  }

  send (command, messageType = CALL_MESSAGE) {
    return this.sendMessage(uuid(), command, messageType);
  }

  sendError (messageId, err) {
    const error = err instanceof OCPPError ? err : new OCPPError(ERROR_INTERNALERROR, err.message);

    return this.sendMessage(messageId, error, CALLERROR_MESSAGE);
  }

  sendMessage (messageId, command, messageType = CALLRESULT_MESSAGE) {
    const socket = this.socket;
    const self = this;
    const commandValues = getObjectValues(command);

    return new Promise((resolve, reject) => {
      let messageToSend;
      let timeoutId = null;

      const onResponse = (payload) => {
        const response = command.createResponse(payload);
        if (timeoutId !== null) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        return resolve(response);
      };
      const onRejectResponse = (reason) => {
        delete self.requests[messageId];
        const error = reason instanceof OCPPError ? reason : new Error(reason);
        if (timeoutId !== null) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        return reject(error);
      };

      switch (messageType) {
        case CALL_MESSAGE:
          this.requests[messageId] = [onResponse, onRejectResponse, traceContext().current()];
          const commandName = command.getCommandName();

          messageToSend = JSON.stringify([messageType, messageId, commandName, commandValues]);
          winston.info(`[OCPP] Sending message: ${messageToSend}`, {
            url: this.url
          });
          break;
        case CALLRESULT_MESSAGE:
          messageToSend = JSON.stringify([messageType, messageId, commandValues]);
          winston.info(`[OCPP] Sending response: ${messageToSend}`, {
            url: this.url
          });
          break;
        case CALLERROR_MESSAGE:
          const { code, message, details } = command;
          messageToSend = JSON.stringify([messageType, messageId, code, message, isPlainJsonObject(details) ? details : {}]);
          winston.info(`[OCPP] Sending error: ${messageToSend}`, {
            url: this.url
          });
          break;
      }

      if (socket.readyState === Websocket.OPEN) {
        socket.send(messageToSend);
      } else {
        return onRejectResponse(`Socket closed ${messageId}`);
      }
      if (messageType !== CALL_MESSAGE) {
        resolve();
      } else {
        timeoutId = setTimeout(() => onRejectResponse(`Timeout for message ${messageId}`), command.timeout || SOCKET_TIMEOUT);
      }
    });
  }

  onRequest (request) {

  }

  onResponseError (commandRequest, responseObj, err) {

  }

  onError (message, err) {

  }
}
