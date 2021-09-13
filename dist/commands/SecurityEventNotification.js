'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SecurityEventNotification = undefined;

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

var _SecurityEventNotification = require('../../ocpp-1.6-schemas/SecurityEventNotification.json');

var _SecurityEventNotification2 = _interopRequireDefault(_SecurityEventNotification);

var _SecurityEventNotificationResponse = require('../../ocpp-1.6-schemas/SecurityEventNotificationResponse.json');

var _SecurityEventNotificationResponse2 = _interopRequireDefault(_SecurityEventNotificationResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var SecurityEventNotification = exports.SecurityEventNotification = function (_BaseCommand) {
  (0, _inherits3.default)(SecurityEventNotification, _BaseCommand);

  function SecurityEventNotification(values) {
    (0, _classCallCheck3.default)(this, SecurityEventNotification);
    return (0, _possibleConstructorReturn3.default)(this, (SecurityEventNotification.__proto__ || (0, _getPrototypeOf2.default)(SecurityEventNotification)).call(this, _SecurityEventNotification2.default, _SecurityEventNotificationResponse2.default, values));
  }

  return SecurityEventNotification;
}(_BaseCommand3.default);
//# sourceMappingURL=SecurityEventNotification.js.map