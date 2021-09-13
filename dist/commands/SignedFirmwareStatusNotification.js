'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SignedFirmwareStatusNotification = undefined;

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

var _SignedFirmwareStatusNotification = require('../../ocpp-1.6-schemas/SignedFirmwareStatusNotification.json');

var _SignedFirmwareStatusNotification2 = _interopRequireDefault(_SignedFirmwareStatusNotification);

var _SignedFirmwareStatusNotificationResponse = require('../../ocpp-1.6-schemas/SignedFirmwareStatusNotificationResponse.json');

var _SignedFirmwareStatusNotificationResponse2 = _interopRequireDefault(_SignedFirmwareStatusNotificationResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var SignedFirmwareStatusNotification = exports.SignedFirmwareStatusNotification = function (_BaseCommand) {
  (0, _inherits3.default)(SignedFirmwareStatusNotification, _BaseCommand);

  function SignedFirmwareStatusNotification(values) {
    (0, _classCallCheck3.default)(this, SignedFirmwareStatusNotification);
    return (0, _possibleConstructorReturn3.default)(this, (SignedFirmwareStatusNotification.__proto__ || (0, _getPrototypeOf2.default)(SignedFirmwareStatusNotification)).call(this, _SignedFirmwareStatusNotification2.default, _SignedFirmwareStatusNotificationResponse2.default, values));
  }

  return SignedFirmwareStatusNotification;
}(_BaseCommand3.default);
//# sourceMappingURL=SignedFirmwareStatusNotification.js.map