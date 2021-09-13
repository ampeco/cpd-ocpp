'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.InstallCertificate = undefined;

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

var _InstallCertificate = require('../../ocpp-1.6-schemas/InstallCertificate.json');

var _InstallCertificate2 = _interopRequireDefault(_InstallCertificate);

var _InstallCertificateResponse = require('../../ocpp-1.6-schemas/InstallCertificateResponse.json');

var _InstallCertificateResponse2 = _interopRequireDefault(_InstallCertificateResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var InstallCertificate = exports.InstallCertificate = function (_BaseCommand) {
  (0, _inherits3.default)(InstallCertificate, _BaseCommand);

  function InstallCertificate(values) {
    (0, _classCallCheck3.default)(this, InstallCertificate);
    return (0, _possibleConstructorReturn3.default)(this, (InstallCertificate.__proto__ || (0, _getPrototypeOf2.default)(InstallCertificate)).call(this, _InstallCertificate2.default, _InstallCertificateResponse2.default, values));
  }

  return InstallCertificate;
}(_BaseCommand3.default);
//# sourceMappingURL=InstallCertificate.js.map