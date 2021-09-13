'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GetInstalledCertificateIds = undefined;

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

var _GetInstalledCertificateIds = require('../../ocpp-1.6-schemas/GetInstalledCertificateIds.json');

var _GetInstalledCertificateIds2 = _interopRequireDefault(_GetInstalledCertificateIds);

var _GetInstalledCertificateIdsResponse = require('../../ocpp-1.6-schemas/GetInstalledCertificateIdsResponse.json');

var _GetInstalledCertificateIdsResponse2 = _interopRequireDefault(_GetInstalledCertificateIdsResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var GetInstalledCertificateIds = exports.GetInstalledCertificateIds = function (_BaseCommand) {
  (0, _inherits3.default)(GetInstalledCertificateIds, _BaseCommand);

  function GetInstalledCertificateIds(values) {
    (0, _classCallCheck3.default)(this, GetInstalledCertificateIds);
    return (0, _possibleConstructorReturn3.default)(this, (GetInstalledCertificateIds.__proto__ || (0, _getPrototypeOf2.default)(GetInstalledCertificateIds)).call(this, _GetInstalledCertificateIds2.default, _GetInstalledCertificateIdsResponse2.default, values));
  }

  return GetInstalledCertificateIds;
}(_BaseCommand3.default);
//# sourceMappingURL=GetInstalledCertificateIds.js.map