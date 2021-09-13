'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CertificateSigned = undefined;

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

var _CertificateSigned = require('../../ocpp-1.6-schemas/CertificateSigned.json');

var _CertificateSigned2 = _interopRequireDefault(_CertificateSigned);

var _CertificateSignedResponse = require('../../ocpp-1.6-schemas/CertificateSignedResponse.json');

var _CertificateSignedResponse2 = _interopRequireDefault(_CertificateSignedResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var CertificateSigned = exports.CertificateSigned = function (_BaseCommand) {
  (0, _inherits3.default)(CertificateSigned, _BaseCommand);

  function CertificateSigned(values) {
    (0, _classCallCheck3.default)(this, CertificateSigned);
    return (0, _possibleConstructorReturn3.default)(this, (CertificateSigned.__proto__ || (0, _getPrototypeOf2.default)(CertificateSigned)).call(this, _CertificateSigned2.default, _CertificateSignedResponse2.default, values));
  }

  return CertificateSigned;
}(_BaseCommand3.default);
//# sourceMappingURL=CertificateSigned.js.map