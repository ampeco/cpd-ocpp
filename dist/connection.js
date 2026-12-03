'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Connection = undefined;

var _stringify = require('babel-runtime/core-js/json/stringify');

var _stringify2 = _interopRequireDefault(_stringify);

var _promise = require('babel-runtime/core-js/promise');

var _promise2 = _interopRequireDefault(_promise);

var _regenerator = require('babel-runtime/regenerator');

var _regenerator2 = _interopRequireDefault(_regenerator);

var _slicedToArray2 = require('babel-runtime/helpers/slicedToArray');

var _slicedToArray3 = _interopRequireDefault(_slicedToArray2);

var _asyncToGenerator2 = require('babel-runtime/helpers/asyncToGenerator');

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = require('babel-runtime/helpers/classCallCheck');

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = require('babel-runtime/helpers/createClass');

var _createClass3 = _interopRequireDefault(_createClass2);

var _possibleConstructorReturn2 = require('babel-runtime/helpers/possibleConstructorReturn');

var _possibleConstructorReturn3 = _interopRequireDefault(_possibleConstructorReturn2);

var _inherits2 = require('babel-runtime/helpers/inherits');

var _inherits3 = _interopRequireDefault(_inherits2);

var _getPrototypeOf = require('babel-runtime/core-js/object/get-prototype-of');

var _getPrototypeOf2 = _interopRequireDefault(_getPrototypeOf);

var _typeof2 = require('babel-runtime/helpers/typeof');

var _typeof3 = _interopRequireDefault(_typeof2);

var _v = require('uuid/v4');

var _v2 = _interopRequireDefault(_v);

var _ws = require('ws');

var _ws2 = _interopRequireDefault(_ws);

var _winston = require('winston');

var _winston2 = _interopRequireDefault(_winston);

var _constants = require('./constants');

var _helpers = require('./helpers');

var _ocppError = require('./ocppError');

var _ocppError2 = _interopRequireDefault(_ocppError);

var _BaseCommand2 = require('./commands/BaseCommand');

var _BaseCommand3 = _interopRequireDefault(_BaseCommand2);

var _traceContext = require('./traceContext');

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var isPlainJsonObject = function isPlainJsonObject(value) {
  if ((typeof value === 'undefined' ? 'undefined' : (0, _typeof3.default)(value)) !== 'object' || value === null) {
    return false;
  }

  var prototype = (0, _getPrototypeOf2.default)(value);
  return (prototype === Object.prototype || prototype === null) && typeof value.toJSON !== 'function';
};

var GenericCommand = function (_BaseCommand) {
  (0, _inherits3.default)(GenericCommand, _BaseCommand);

  function GenericCommand(command, values) {
    (0, _classCallCheck3.default)(this, GenericCommand);

    var _this = (0, _possibleConstructorReturn3.default)(this, (GenericCommand.__proto__ || (0, _getPrototypeOf2.default)(GenericCommand)).call(this, false, false, values));

    _this.commandOcpp = command;
    return _this;
  }

  (0, _createClass3.default)(GenericCommand, [{
    key: 'getCommandName',
    value: function getCommandName() {
      return this.commandOcpp;
    }
  }]);
  return GenericCommand;
}(_BaseCommand3.default);

var Connection = exports.Connection = function () {
  function Connection(socket) {
    var _this2 = this;

    var req = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    (0, _classCallCheck3.default)(this, Connection);

    this.socket = socket;
    this.req = req;
    this.requests = {};

    if (req) {
      this.url = req && req.url;
      var ip = req && (req.connection && req.connection.remoteAddress || req.headers['x-forwarded-for']);

      _winston2.default.info('[OCPP] New connection from "' + ip + '", protocol "' + socket.protocol + '", url "' + this.url + '"', {
        ip: ip,
        protocol: socket.protocol,
        url: this.url
      });
    } else {
      this.url = 'SERVER';
      _winston2.default.info('[OCPP] New connection to server');
    }

    socket.on('message', function (msg) {
      return _this2.onMessage(msg);
    });

    socket.on('error', function (err) {
      console.info(err);
    });
  }

  (0, _createClass3.default)(Connection, [{
    key: 'onMessage',
    value: function () {
      var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(message) {
        var _this3 = this;

        var messageType, messageId, commandNameOrPayload, commandPayload, errorDetails, _JSON$parse, _JSON$parse2, pendingRequest, runInTraceContext;

        return _regenerator2.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                messageType = void 0, messageId = void 0, commandNameOrPayload = void 0, commandPayload = void 0, errorDetails = void 0;
                _context2.prev = 1;
                _context2.prev = 2;
                _JSON$parse = JSON.parse(message);
                _JSON$parse2 = (0, _slicedToArray3.default)(_JSON$parse, 5);
                messageType = _JSON$parse2[0];
                messageId = _JSON$parse2[1];
                commandNameOrPayload = _JSON$parse2[2];
                commandPayload = _JSON$parse2[3];
                errorDetails = _JSON$parse2[4];
                _context2.next = 15;
                break;

              case 12:
                _context2.prev = 12;
                _context2.t0 = _context2['catch'](2);
                throw new Error('Failed to parse message: "' + message + '", ' + _context2.t0.message);

              case 15:
                pendingRequest = messageType === _constants.CALLRESULT_MESSAGE || messageType === _constants.CALLERROR_MESSAGE ? this.requests[messageId] : undefined;
                runInTraceContext = pendingRequest ? function (fn) {
                  return (0, _traceContext.traceContext)().runAs(pendingRequest[2], fn);
                } : function (fn) {
                  return (0, _traceContext.traceContext)().runNew(fn);
                };
                _context2.next = 19;
                return runInTraceContext((0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee() {
                  var commandRequest, responseData, responseObj, request, _request, responseCallback, _requests$messageId, onRejectResponse;

                  return _regenerator2.default.wrap(function _callee$(_context) {
                    while (1) {
                      switch (_context.prev = _context.next) {
                        case 0:
                          _context.t0 = messageType;
                          _context.next = _context.t0 === _constants.CALL_MESSAGE ? 3 : _context.t0 === _constants.CALLRESULT_MESSAGE ? 36 : _context.t0 === _constants.CALLERROR_MESSAGE ? 48 : 55;
                          break;

                        case 3:
                          // request
                          _winston2.default.info('[OCPP] Received message: ' + message, {
                            url: _this3.url,
                            message: message
                          });

                          commandRequest = void 0, responseData = void 0, responseObj = void 0;
                          _context.prev = 5;

                          commandRequest = new GenericCommand(commandNameOrPayload, commandPayload);
                          _context.next = 14;
                          break;

                        case 9:
                          _context.prev = 9;
                          _context.t1 = _context['catch'](5);
                          _context.next = 13;
                          return _this3.sendError(messageId, new _ocppError2.default(_ocppError.ERROR_FORMATIONVIOLATION, _context.t1.message));

                        case 13:
                          return _context.abrupt('return', _context.sent);

                        case 14:
                          _context.prev = 14;
                          _context.next = 17;
                          return _this3.onRequest(commandRequest);

                        case 17:
                          responseData = _context.sent;

                          responseObj = commandRequest.createResponse(responseData);
                          _context.next = 26;
                          break;

                        case 21:
                          _context.prev = 21;
                          _context.t2 = _context['catch'](14);
                          _context.next = 25;
                          return _this3.sendError(messageId, _context.t2);

                        case 25:
                          return _context.abrupt('return', _context.sent);

                        case 26:
                          _context.prev = 26;
                          _context.next = 29;
                          return _this3.sendMessage(messageId, responseObj, _constants.CALLRESULT_MESSAGE);

                        case 29:
                          _context.next = 35;
                          break;

                        case 31:
                          _context.prev = 31;
                          _context.t3 = _context['catch'](26);
                          _context.next = 35;
                          return _this3.onResponseError(commandRequest, responseObj, _context.t3);

                        case 35:
                          return _context.abrupt('break', 56);

                        case 36:
                          // response
                          _winston2.default.info('[OCPP] Received response: ' + message, {
                            url: _this3.url,
                            message: message
                          });

                          request = _this3.requests[messageId];

                          if (request) {
                            _context.next = 40;
                            break;
                          }

                          throw new Error('Response for unknown message ' + messageId + ' @ ' + _this3.url + ' ' + message);

                        case 40:
                          delete _this3.requests[messageId];

                          if (!(!Array.isArray(request) || request.length <= 0)) {
                            _context.next = 43;
                            break;
                          }

                          throw new Error('Response for unknown message ' + messageId + ' @ ' + _this3.url + ' ' + message + '. The callback array is invalid');

                        case 43:
                          _request = (0, _slicedToArray3.default)(request, 1), responseCallback = _request[0];

                          if (responseCallback) {
                            _context.next = 46;
                            break;
                          }

                          throw new Error('Response for unknown message ' + messageId + ' @ ' + _this3.url + ' ' + message);

                        case 46:

                          responseCallback(commandNameOrPayload);
                          return _context.abrupt('break', 56);

                        case 48:
                          // error response
                          _winston2.default.info('[OCPP] Received error: ' + message, {
                            url: _this3.url,
                            message: message
                          });

                          if (_this3.requests[messageId]) {
                            _context.next = 51;
                            break;
                          }

                          throw new Error('Response for unknown message ' + messageId + ' @ ' + _this3.url + ' ' + message);

                        case 51:
                          _requests$messageId = (0, _slicedToArray3.default)(_this3.requests[messageId], 2), onRejectResponse = _requests$messageId[1];

                          delete _this3.requests[messageId];

                          onRejectResponse(new _ocppError2.default(commandNameOrPayload, commandPayload, errorDetails));
                          return _context.abrupt('break', 56);

                        case 55:
                          throw new Error('Wrong message type ' + messageType + ' @ ' + _this3.url + ' ' + message);

                        case 56:
                        case 'end':
                          return _context.stop();
                      }
                    }
                  }, _callee, _this3, [[5, 9], [14, 21], [26, 31]]);
                })));

              case 19:
                _context2.next = 24;
                break;

              case 21:
                _context2.prev = 21;
                _context2.t1 = _context2['catch'](1);

                this.onError(message, _context2.t1);

              case 24:
              case 'end':
                return _context2.stop();
            }
          }
        }, _callee2, this, [[1, 21], [2, 12]]);
      }));

      function onMessage(_x2) {
        return _ref.apply(this, arguments);
      }

      return onMessage;
    }()
  }, {
    key: 'send',
    value: function send(command) {
      var messageType = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : _constants.CALL_MESSAGE;

      return this.sendMessage((0, _v2.default)(), command, messageType);
    }
  }, {
    key: 'sendError',
    value: function sendError(messageId, err) {
      var error = err instanceof _ocppError2.default ? err : new _ocppError2.default(_ocppError.ERROR_INTERNALERROR, err.message);

      return this.sendMessage(messageId, error, _constants.CALLERROR_MESSAGE);
    }
  }, {
    key: 'sendMessage',
    value: function sendMessage(messageId, command) {
      var _this4 = this;

      var messageType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : _constants.CALLRESULT_MESSAGE;

      var socket = this.socket;
      var self = this;
      var commandValues = (0, _helpers.getObjectValues)(command);

      return new _promise2.default(function (resolve, reject) {
        var messageToSend = void 0;
        var timeoutId = null;

        var onResponse = function onResponse(payload) {
          var response = command.createResponse(payload);
          if (timeoutId !== null) {
            clearTimeout(timeoutId);
            timeoutId = null;
          }
          return resolve(response);
        };
        var onRejectResponse = function onRejectResponse(reason) {
          delete self.requests[messageId];
          var error = reason instanceof _ocppError2.default ? reason : new Error(reason);
          if (timeoutId !== null) {
            clearTimeout(timeoutId);
            timeoutId = null;
          }
          return reject(error);
        };

        switch (messageType) {
          case _constants.CALL_MESSAGE:
            _this4.requests[messageId] = [onResponse, onRejectResponse, (0, _traceContext.traceContext)().current()];
            var commandName = command.getCommandName();

            messageToSend = (0, _stringify2.default)([messageType, messageId, commandName, commandValues]);
            _winston2.default.info('[OCPP] Sending message: ' + messageToSend, {
              url: _this4.url
            });
            break;
          case _constants.CALLRESULT_MESSAGE:
            messageToSend = (0, _stringify2.default)([messageType, messageId, commandValues]);
            _winston2.default.info('[OCPP] Sending response: ' + messageToSend, {
              url: _this4.url
            });
            break;
          case _constants.CALLERROR_MESSAGE:
            var code = command.code,
                message = command.message,
                details = command.details;

            messageToSend = (0, _stringify2.default)([messageType, messageId, code, message, isPlainJsonObject(details) ? details : {}]);
            _winston2.default.info('[OCPP] Sending error: ' + messageToSend, {
              url: _this4.url
            });
            break;
        }

        if (socket.readyState === _ws2.default.OPEN) {
          socket.send(messageToSend);
        } else {
          return onRejectResponse('Socket closed ' + messageId);
        }
        if (messageType !== _constants.CALL_MESSAGE) {
          resolve();
        } else {
          timeoutId = setTimeout(function () {
            return onRejectResponse('Timeout for message ' + messageId);
          }, command.timeout || _constants.SOCKET_TIMEOUT);
        }
      });
    }
  }, {
    key: 'onRequest',
    value: function onRequest(request) {}
  }, {
    key: 'onResponseError',
    value: function onResponseError(commandRequest, responseObj, err) {}
  }, {
    key: 'onError',
    value: function onError(message, err) {}
  }]);
  return Connection;
}();
//# sourceMappingURL=connection.js.map