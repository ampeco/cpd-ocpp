'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SignedUpdateFirmware = undefined;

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

var _SignedUpdateFirmware = require('../../ocpp-1.6-schemas/SignedUpdateFirmware.json');

var _SignedUpdateFirmware2 = _interopRequireDefault(_SignedUpdateFirmware);

var _SignedUpdateFirmwareResponse = require('../../ocpp-1.6-schemas/SignedUpdateFirmwareResponse.json');

var _SignedUpdateFirmwareResponse2 = _interopRequireDefault(_SignedUpdateFirmwareResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var SignedUpdateFirmware = exports.SignedUpdateFirmware = function (_BaseCommand) {
  (0, _inherits3.default)(SignedUpdateFirmware, _BaseCommand);

  function SignedUpdateFirmware(values) {
    (0, _classCallCheck3.default)(this, SignedUpdateFirmware);
    return (0, _possibleConstructorReturn3.default)(this, (SignedUpdateFirmware.__proto__ || (0, _getPrototypeOf2.default)(SignedUpdateFirmware)).call(this, _SignedUpdateFirmware2.default, _SignedUpdateFirmwareResponse2.default, values));
  }

  return SignedUpdateFirmware;
}(_BaseCommand3.default);
//# sourceMappingURL=SignedUpdateFirmware.js.map