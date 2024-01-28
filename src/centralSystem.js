import WebSocket from 'ws';
import winston from 'winston';
import {Connection} from './connection';
import {OCPP_PROTOCOLS} from './constants';
import CentralSystemClient from './centralSystemClient';

import auth from 'basic-auth';

export default class CentralSystem {
  constructor (options) {
    this.options = options || {};
    this.clients = [];
  }

  listen (port = 9220, host = null) {
    this.port = port;

    const validateConnection = this.options.validateConnection || (() => [true]);

    const wsOptions = {
      port,
      host,
      handleProtocols: (protocols, req) => {
        for (let i = OCPP_PROTOCOLS.length - 1; i >= 0; i--) {
          let location = protocols.map(proto => proto.toLowerCase()).indexOf(OCPP_PROTOCOLS[i]);
          if (location === -1) {
            continue;
          }
          return protocols[location];
        }
      },
      verifyClient: async (info, cb) => {
        const user = auth(info.req);
        let [isAccept, code, message] = await validateConnection(info.req.url, user, info.req.headers['x-forwarded-proto'] || 'http', info.req, info.req.headers['sec-websocket-protocol']);

        if (!code) {
          code = 404;
        }
        if (!message) {
          message = 'Central System does not recognize the charge point identifier in the URL path';
        }
        winston.info(`[OCPP] Request for connect "${info.req.url}" (${info.req.headers['sec-websocket-protocol']}) - ${isAccept ? 'Valid identifier' : 'Invalid identifier'}. Headers: ${JSON.stringify(info.req.headers)}`, {
          url: info.req.url,
          protocol: info.req.headers['sec-websocket-protocol'],
          isValid: isAccept,
          headers: info.req.headers
        });

        cb(isAccept, code, message);
      },
      ...(this.options.wsOptions || {})
    };

    this.server = new WebSocket.Server(wsOptions);

    this.server.on('error', (ws, req) => {
      console.info(ws, req);
    });

    this.server.on('upgrade', (ws, req) => {
      console.info(req);
    });
    this.server.on('connection', (ws, req) => this.onNewConnection(ws, req));

    if (this.options.onHeaders) {
      this.server.on('headers', this.options.onHeaders);
    }

    winston.debug(`Listen on ${host || 'default host'}:${port}`);
  }

  onNewConnection (socket, req) {
    socket.on('error', (err) => {
      console.info(err, socket.readyState);
    });

    // if (!socket.protocol) {
    //   // From Spec: If the Central System does not agree to using one of the subprotocols offered by the client,
    //   // it MUST complete the WebSocket handshake with a response without a Sec-WebSocket-Protocol header and then
    //   // immediately close the WebSocket connection.
    //   debug(`Close connection due to unsupported protocol`);
    //   return socket.close();
    // }

    const connection = new Connection(socket, req);

    const client = new CentralSystemClient(connection);

    connection.onRequest = (command) => this.onRequest(client, command);
    connection.onResponseError = (command, response, error) => this.onResponseError(client, command, response, error);
    connection.onError = (message, error) => this.onError(client, message, error);

    socket.on('close', (err) => {
      winston.info(`[OCPP] Closing socket for ${req.url}: ${err}`, {
        url: req.url,
        error: err
      });
      const index = this.clients.indexOf(client);
      this.clients.splice(index, 1);
    });
    this.clients.push(client);
  }

  async onRequest (client, command) {
    // implementation
  }

  async onResponseError (client, command, response, error) {
    // implementation
  }
  async onError (client, message, error) {
    // implementation
  }
}
