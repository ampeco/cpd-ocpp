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

var _getPrototypeOf = require('babel-runtime/core-js/object/get-prototype-of');

var _getPrototypeOf2 = _interopRequireDefault(_getPrototypeOf);

var _classCallCheck2 = require('babel-runtime/helpers/classCallCheck');

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = require('babel-runtime/helpers/createClass');

var _createClass3 = _interopRequireDefault(_createClass2);

var _possibleConstructorReturn2 = require('babel-runtime/helpers/possibleConstructorReturn');

var _possibleConstructorReturn3 = _interopRequireDefault(_possibleConstructorReturn2);

var _inherits2 = require('babel-runtime/helpers/inherits');

var _inherits3 = _interopRequireDefault(_inherits2);

var _v = require('uuid/v4');

var _v2 = _interopRequireDefault(_v);

var _ws = require('ws');

var _ws2 = _interopRequireDefault(_ws);

var _debug = require('debug');

var _debug2 = _interopRequireDefault(_debug);

var _commands = require('./commands');

var _commands2 = _interopRequireDefault(_commands);

var _constants = require('./constants');

var _helpers = require('./helpers');

var _ocppError = require('./ocppError');

var _ocppError2 = _interopRequireDefault(_ocppError);

var _BaseCommand2 = require('./commands/BaseCommand');

var _BaseCommand3 = _interopRequireDefault(_BaseCommand2);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var debug = (0, _debug2.default)(_constants.DEBUG_LIBNAME);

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

      debug('New connection from "' + ip + '", protocol "' + socket.protocol + '", url "' + this.url + '"');
    } else {
      this.url = 'SERVER';
      debug('New connection to server');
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
      var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(message) {
        var messageType, messageId, commandNameOrPayload, commandPayload, errorDetails, _JSON$parse, _JSON$parse2, commandRequest, responseData, responseObj, request, _request, responseCallback, _requests$messageId, onRejectResponse;

        return _regenerator2.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                messageType = void 0, messageId = void 0, commandNameOrPayload = void 0, commandPayload = void 0, errorDetails = void 0;
                _context.prev = 1;
                _JSON$parse = JSON.parse(message);
                _JSON$parse2 = (0, _slicedToArray3.default)(_JSON$parse, 5);
                messageType = _JSON$parse2[0];
                messageId = _JSON$parse2[1];
                commandNameOrPayload = _JSON$parse2[2];
                commandPayload = _JSON$parse2[3];
                errorDetails = _JSON$parse2[4];
                _context.next = 14;
                break;

              case 11:
                _context.prev = 11;
                _context.t0 = _context['catch'](1);
                throw new Error('Failed to parse message: "' + message + '", ' + _context.t0.message);

              case 14:
                _context.t1 = messageType;
                _context.next = _context.t1 === _constants.CALL_MESSAGE ? 17 : _context.t1 === _constants.CALLRESULT_MESSAGE ? 50 : _context.t1 === _constants.CALLERROR_MESSAGE ? 63 : 70;
                break;

              case 17:
                // request
                debug('>> ' + this.url + ': ' + message);

                commandRequest = void 0, responseData = void 0, responseObj = void 0;
                _context.prev = 19;

                commandRequest = new GenericCommand(commandNameOrPayload, commandPayload);
                _context.next = 28;
                break;

              case 23:
                _context.prev = 23;
                _context.t2 = _context['catch'](19);
                _context.next = 27;
                return this.sendError(messageId, new _ocppError2.default(_ocppError.ERROR_FORMATIONVIOLATION, _context.t2.message));

              case 27:
                return _context.abrupt('return', _context.sent);

              case 28:
                _context.prev = 28;
                _context.next = 31;
                return this.onRequest(commandRequest);

              case 31:
                responseData = _context.sent;

                responseObj = commandRequest.createResponse(responseData);
                _context.next = 40;
                break;

              case 35:
                _context.prev = 35;
                _context.t3 = _context['catch'](28);
                _context.next = 39;
                return this.sendError(messageId, _context.t3);

              case 39:
                return _context.abrupt('return', _context.sent);

              case 40:
                _context.prev = 40;
                _context.next = 43;
                return this.sendMessage(messageId, responseObj, _constants.CALLRESULT_MESSAGE);

              case 43:
                _context.next = 49;
                break;

              case 45:
                _context.prev = 45;
                _context.t4 = _context['catch'](40);
                _context.next = 49;
                return this.onResponseError(commandRequest, responseObj, _context.t4);

              case 49:
                return _context.abrupt('break', 71);

              case 50:
                // response
                debug('>> ' + this.url + ': ' + message);

                request = this.requests[messageId];

                if (request) {
                  _context.next = 54;
                  break;
                }

                throw new Error('Response for unknown message ' + messageId + ' @ ' + this.url + ' ' + message);

              case 54:
                if (!(!Array.isArray(request) || request.length <= 0)) {
                  _context.next = 57;
                  break;
                }

                debug(request);
                throw new Error('Response for unknown message ' + messageId + ' @ ' + this.url + ' ' + message + '. The callback array is invalid');

              case 57:
                _request = (0, _slicedToArray3.default)(request, 1), responseCallback = _request[0];

                if (responseCallback) {
                  _context.next = 60;
                  break;
                }

                throw new Error('Response for unknown message ' + messageId + ' @ ' + this.url + ' ' + message);

              case 60:
                delete this.requests[messageId];

                responseCallback(commandNameOrPayload);
                return _context.abrupt('break', 71);

              case 63:
                // error response
                debug('>> ' + this.url + ': ' + message);

                if (this.requests[messageId]) {
                  _context.next = 66;
                  break;
                }

                throw new Error('Response for unknown message ' + messageId + ' @ ' + this.url + ' ' + message);

              case 66:
                _requests$messageId = (0, _slicedToArray3.default)(this.requests[messageId], 2), onRejectResponse = _requests$messageId[1];

                delete this.requests[messageId];

                onRejectResponse(new _ocppError2.default(commandNameOrPayload, commandPayload, errorDetails));
                return _context.abrupt('break', 71);

              case 70:
                throw new Error('Wrong message type ' + messageType + ' @ ' + this.url + ' ' + message);

              case 71:
              case 'end':
                return _context.stop();
            }
          }
        }, _callee, this, [[1, 11], [19, 23], [28, 35], [40, 45]]);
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
      debug('Error: ' + err.message);

      var error = err instanceof _ocppError2.default ? err : new _ocppError2.default(_ocppError.ERROR_INTERNALERROR, err.message);

      return this.sendMessage(messageId, error, _constants.CALLERROR_MESSAGE);
    }
  }, {
    key: 'sendMessage',
    value: function sendMessage(messageId, command) {
      var _this3 = this;

      var messageType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : _constants.CALLRESULT_MESSAGE;

      var socket = this.socket;
      var self = this;
      var commandValues = (0, _helpers.getObjectValues)(command);

      return new _promise2.default(function (resolve, reject) {
        var messageToSend = void 0;

        switch (messageType) {
          case _constants.CALL_MESSAGE:
            _this3.requests[messageId] = [onResponse, onRejectResponse];
            var commandName = command.getCommandName();

            messageToSend = (0, _stringify2.default)([messageType, messageId, commandName, commandValues]);
            break;
          case _constants.CALLRESULT_MESSAGE:
            messageToSend = (0, _stringify2.default)([messageType, messageId, commandValues]);
            break;
          case _constants.CALLERROR_MESSAGE:
            var code = command.code,
                message = command.message,
                details = command.details;

            messageToSend = (0, _stringify2.default)([messageType, messageId, code, message, details]);
            break;
        }

        debug('<< ' + messageToSend);
        if (socket.readyState === _ws2.default.OPEN) {
          socket.send(messageToSend);
        } else {
          return onRejectResponse('Socket closed ' + messageId);
        }
        if (messageType !== _constants.CALL_MESSAGE) {
          resolve();
        } else {
          setTimeout(function () {
            return onRejectResponse('Timeout for message ' + messageId);
          }, _constants.SOCKET_TIMEOUT);
        }

        function onResponse(payload) {
          var response = command.createResponse(payload);

          return resolve(response);
        }
        function onRejectResponse(reason) {
          self.requests[messageId] = [function () {}];
          var error = reason instanceof _ocppError2.default ? reason : new Error(reason);
          return reject(error);
        }
      });
    }
  }, {
    key: 'onRequest',
    value: function onRequest(request) {}
  }, {
    key: 'onResponseError',
    value: function onResponseError(commandRequest, responseObj, err) {}
  }]);
  return Connection;
}();
//# sourceMappingURL=connection.js.map