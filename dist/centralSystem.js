'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});

var _regenerator = require('babel-runtime/regenerator');

var _regenerator2 = _interopRequireDefault(_regenerator);

var _stringify = require('babel-runtime/core-js/json/stringify');

var _stringify2 = _interopRequireDefault(_stringify);

var _slicedToArray2 = require('babel-runtime/helpers/slicedToArray');

var _slicedToArray3 = _interopRequireDefault(_slicedToArray2);

var _asyncToGenerator2 = require('babel-runtime/helpers/asyncToGenerator');

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _extends2 = require('babel-runtime/helpers/extends');

var _extends3 = _interopRequireDefault(_extends2);

var _classCallCheck2 = require('babel-runtime/helpers/classCallCheck');

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = require('babel-runtime/helpers/createClass');

var _createClass3 = _interopRequireDefault(_createClass2);

var _ws = require('ws');

var _ws2 = _interopRequireDefault(_ws);

var _winston = require('winston');

var _winston2 = _interopRequireDefault(_winston);

var _connection = require('./connection');

var _constants = require('./constants');

var _centralSystemClient = require('./centralSystemClient');

var _centralSystemClient2 = _interopRequireDefault(_centralSystemClient);

var _basicAuth = require('basic-auth');

var _basicAuth2 = _interopRequireDefault(_basicAuth);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var CentralSystem = function () {
  function CentralSystem(options) {
    (0, _classCallCheck3.default)(this, CentralSystem);

    this.options = options || {};
    this.clients = [];
  }

  (0, _createClass3.default)(CentralSystem, [{
    key: 'listen',
    value: function listen() {
      var _this = this;

      var port = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 9220;
      var host = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;

      this.port = port;

      var validateConnection = this.options.validateConnection || function () {
        return [true];
      };

      var wsOptions = (0, _extends3.default)({
        port: port,
        host: host,
        handleProtocols: function handleProtocols(protocols, req) {
          for (var i = _constants.OCPP_PROTOCOLS.length - 1; i >= 0; i--) {
            var location = protocols.map(function (proto) {
              return proto.toLowerCase();
            }).indexOf(_constants.OCPP_PROTOCOLS[i]);
            if (location === -1) {
              continue;
            }
            return protocols[location];
          }
        },
        verifyClient: function () {
          var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(info, cb) {
            var user, _ref2, _ref3, isAccept, code, message;

            return _regenerator2.default.wrap(function _callee$(_context) {
              while (1) {
                switch (_context.prev = _context.next) {
                  case 0:
                    user = (0, _basicAuth2.default)(info.req);
                    _context.next = 3;
                    return validateConnection(info.req.url, user, info.req.headers['x-forwarded-proto'] || 'http', info.req, info.req.headers['sec-websocket-protocol']);

                  case 3:
                    _ref2 = _context.sent;
                    _ref3 = (0, _slicedToArray3.default)(_ref2, 3);
                    isAccept = _ref3[0];
                    code = _ref3[1];
                    message = _ref3[2];


                    if (!code) {
                      code = 404;
                    }
                    if (!message) {
                      message = 'Central System does not recognize the charge point identifier in the URL path';
                    }
                    _winston2.default.info('[OCPP] Request for connect "' + info.req.url + '" (' + info.req.headers['sec-websocket-protocol'] + ') - ' + (isAccept ? 'Valid identifier' : 'Invalid identifier') + '. Headers: ' + (0, _stringify2.default)(info.req.headers), {
                      url: info.req.url,
                      protocol: info.req.headers['sec-websocket-protocol'],
                      isValid: isAccept,
                      headers: info.req.headers
                    });

                    cb(isAccept, code, message);

                  case 12:
                  case 'end':
                    return _context.stop();
                }
              }
            }, _callee, _this);
          }));

          function verifyClient(_x3, _x4) {
            return _ref.apply(this, arguments);
          }

          return verifyClient;
        }()
      }, this.options.wsOptions || {});

      this.server = new _ws2.default.Server(wsOptions);

      this.server.on('error', function (ws, req) {
        console.info(ws, req);
      });

      this.server.on('upgrade', function (ws, req) {
        console.info(req);
      });
      this.server.on('connection', function (ws, req) {
        return _this.onNewConnection(ws, req);
      });

      if (this.options.onHeaders) {
        this.server.on('headers', this.options.onHeaders);
      }

      _winston2.default.debug('Listen on ' + (host || 'default host') + ':' + port);
    }
  }, {
    key: 'onNewConnection',
    value: function onNewConnection(socket, req) {
      var _this2 = this;

      socket.on('error', function (err) {
        console.info(err, socket.readyState);
      });

      // if (!socket.protocol) {
      //   // From Spec: If the Central System does not agree to using one of the subprotocols offered by the client,
      //   // it MUST complete the WebSocket handshake with a response without a Sec-WebSocket-Protocol header and then
      //   // immediately close the WebSocket connection.
      //   debug(`Close connection due to unsupported protocol`);
      //   return socket.close();
      // }

      var connection = new _connection.Connection(socket, req);

      var client = new _centralSystemClient2.default(connection);

      connection.onRequest = function (command) {
        return _this2.onRequest(client, command);
      };
      connection.onResponseError = function (command, response, error) {
        return _this2.onResponseError(client, command, response, error);
      };
      connection.onError = function (message, error) {
        return _this2.onError(client, message, error);
      };

      socket.on('close', function (err) {
        _winston2.default.info('[OCPP] Closing socket for ' + req.url + ': ' + err, {
          url: req.url,
          error: err
        });
        var index = _this2.clients.indexOf(client);
        _this2.clients.splice(index, 1);
      });
      this.clients.push(client);
    }
  }, {
    key: 'onRequest',
    value: function () {
      var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(client, command) {
        return _regenerator2.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
              case 'end':
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function onRequest(_x5, _x6) {
        return _ref4.apply(this, arguments);
      }

      return onRequest;
    }()
  }, {
    key: 'onResponseError',
    value: function () {
      var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3(client, command, response, error) {
        return _regenerator2.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
              case 'end':
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function onResponseError(_x7, _x8, _x9, _x10) {
        return _ref5.apply(this, arguments);
      }

      return onResponseError;
    }()
  }, {
    key: 'onError',
    value: function () {
      var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(client, message, error) {
        return _regenerator2.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
              case 'end':
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      function onError(_x11, _x12, _x13) {
        return _ref6.apply(this, arguments);
      }

      return onError;
    }()
  }]);
  return CentralSystem;
}();

exports.default = CentralSystem;
//# sourceMappingURL=centralSystem.js.map