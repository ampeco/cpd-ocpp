'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SecurityEventNotification = exports.CRITICAL_NOTIFICATION_TYPES = exports.NOTIFICATION_TYPE_INVALID_TLS_CIPHER_SUITE = exports.NOTIFICATION_TYPE_INVALID_TLS_VERSION = exports.NOTIFICATION_TYPE_INVALID_CHARGE_POINT_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_CENTRAL_SYSTEM_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNING_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNATURE = exports.NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED = exports.NOTIFICATION_TYPE_ATTEMPTED_REPLAY_ATTACKS = exports.NOTIFICATION_TYPE_INVALID_MESSAGES = exports.NOTIFICATION_TYPE_MEMORY_EXHAUSTION = exports.NOTIFICATION_TYPE_RECONFIGURATION_OF_SECURITY_PARAMETERS = exports.NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED = exports.NOTIFICATION_TYPE_RESET_OR_REBOOT = exports.NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE = exports.NOTIFICATION_TYPE_SETTING_SYSTEM_TIME = exports.NOTIFICATION_TYPE_CENTRAL_SYSTEM_FAILED_TO_AUTHENTICATE = exports.NOTIFICATION_TYPE_FAILED_TO_AUTHENTICATE_AT_CENTRAL_SYSTEM = exports.NOTIFICATION_TYPE_FIRMWARE_UPDATED = undefined;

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

var NOTIFICATION_TYPE_FIRMWARE_UPDATED = exports.NOTIFICATION_TYPE_FIRMWARE_UPDATED = 'FirmwareUpdated';
var NOTIFICATION_TYPE_FAILED_TO_AUTHENTICATE_AT_CENTRAL_SYSTEM = exports.NOTIFICATION_TYPE_FAILED_TO_AUTHENTICATE_AT_CENTRAL_SYSTEM = 'FailedToAuthenticateAtCentralSystem';
var NOTIFICATION_TYPE_CENTRAL_SYSTEM_FAILED_TO_AUTHENTICATE = exports.NOTIFICATION_TYPE_CENTRAL_SYSTEM_FAILED_TO_AUTHENTICATE = 'CentralSystemFailedToAuthenticate';
var NOTIFICATION_TYPE_SETTING_SYSTEM_TIME = exports.NOTIFICATION_TYPE_SETTING_SYSTEM_TIME = 'SettingSystemTime';
var NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE = exports.NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE = 'StartupOfTheDevice';
var NOTIFICATION_TYPE_RESET_OR_REBOOT = exports.NOTIFICATION_TYPE_RESET_OR_REBOOT = 'ResetOrReboot';
var NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED = exports.NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED = 'SecurityLogWasCleared';
var NOTIFICATION_TYPE_RECONFIGURATION_OF_SECURITY_PARAMETERS = exports.NOTIFICATION_TYPE_RECONFIGURATION_OF_SECURITY_PARAMETERS = 'ReconfigurationOfSecurityParameters';
var NOTIFICATION_TYPE_MEMORY_EXHAUSTION = exports.NOTIFICATION_TYPE_MEMORY_EXHAUSTION = 'MemoryExhaustion';
var NOTIFICATION_TYPE_INVALID_MESSAGES = exports.NOTIFICATION_TYPE_INVALID_MESSAGES = 'InvalidMessages';
var NOTIFICATION_TYPE_ATTEMPTED_REPLAY_ATTACKS = exports.NOTIFICATION_TYPE_ATTEMPTED_REPLAY_ATTACKS = 'AttemptedReplayAttacks';
var NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED = exports.NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED = 'TamperDetectionActivated';
var NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNATURE = exports.NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNATURE = 'InvalidFirmwareSignature';
var NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNING_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNING_CERTIFICATE = 'InvalidFirmwareSigningCertificate';
var NOTIFICATION_TYPE_INVALID_CENTRAL_SYSTEM_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_CENTRAL_SYSTEM_CERTIFICATE = 'InvalidCentralSystemCertificate';
var NOTIFICATION_TYPE_INVALID_CHARGE_POINT_CERTIFICATE = exports.NOTIFICATION_TYPE_INVALID_CHARGE_POINT_CERTIFICATE = 'InvalidChargePointCertificate';
var NOTIFICATION_TYPE_INVALID_TLS_VERSION = exports.NOTIFICATION_TYPE_INVALID_TLS_VERSION = 'InvalidTLSVersion';
var NOTIFICATION_TYPE_INVALID_TLS_CIPHER_SUITE = exports.NOTIFICATION_TYPE_INVALID_TLS_CIPHER_SUITE = 'InvalidTLSCipherSuite';

var CRITICAL_NOTIFICATION_TYPES = exports.CRITICAL_NOTIFICATION_TYPES = [NOTIFICATION_TYPE_FIRMWARE_UPDATED, NOTIFICATION_TYPE_SETTING_SYSTEM_TIME, NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE, NOTIFICATION_TYPE_RESET_OR_REBOOT, NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED, NOTIFICATION_TYPE_MEMORY_EXHAUSTION, NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED];

var SecurityEventNotification = exports.SecurityEventNotification = function (_BaseCommand) {
  (0, _inherits3.default)(SecurityEventNotification, _BaseCommand);

  function SecurityEventNotification(values) {
    (0, _classCallCheck3.default)(this, SecurityEventNotification);
    return (0, _possibleConstructorReturn3.default)(this, (SecurityEventNotification.__proto__ || (0, _getPrototypeOf2.default)(SecurityEventNotification)).call(this, _SecurityEventNotification2.default, _SecurityEventNotificationResponse2.default, values));
  }

  return SecurityEventNotification;
}(_BaseCommand3.default);
//# sourceMappingURL=SecurityEventNotification.js.map