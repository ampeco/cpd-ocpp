'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LogStatusNotification = undefined;

var _getPrototypeOf = require('babel-runtime/core-js/object/get-prototype-of');

var _getPrototypeOf2 = _interopRequireDefault(_getPrototypeOf);

var _classCallCheck2 = require('babel-runtime/helpers/classCallCheck');

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _possibleConstructorReturn2 = require('babel-runtime/helpers/possibleConstructorReturn');

var _possibleConstructorReturn3 = _interopRequireDefault(_possibleConstructorReturn2);

var _inherits2 = require('babel-runtime/helpers/inherits');

var _inherits3 = _interopRequireDefault(_inherits2);

var _BaseCommand2 = require('./BaseCommand');

var _BaseCommand3 = _interopRequireDefault(_BaseCommand2);

var _LogStatusNotification = require('../../ocpp-1.6-schemas/LogStatusNotification.json');

var _LogStatusNotification2 = _interopRequireDefault(_LogStatusNotification);

var _LogStatusNotificationResponse = require('../../ocpp-1.6-schemas/LogStatusNotificationResponse.json');

var _LogStatusNotificationResponse2 = _interopRequireDefault(_LogStatusNotificationResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var LogStatusNotification = exports.LogStatusNotification = function (_BaseCommand) {
  (0, _inherits3.default)(LogStatusNotification, _BaseCommand);

  function LogStatusNotification(values) {
    (0, _classCallCheck3.default)(this, LogStatusNotification);
    return (0, _possibleConstructorReturn3.default)(this, (LogStatusNotification.__proto__ || (0, _getPrototypeOf2.default)(LogStatusNotification)).call(this, _LogStatusNotification2.default, _LogStatusNotificationResponse2.default, values));
  }

  return LogStatusNotification;
}(_BaseCommand3.default);
//# sourceMappingURL=LogStatusNotification.js.map