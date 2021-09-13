'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DeleteCertificate = undefined;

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

var _DeleteCertificate = require('../../ocpp-1.6-schemas/DeleteCertificate.json');

var _DeleteCertificate2 = _interopRequireDefault(_DeleteCertificate);

var _DeleteCertificateResponse = require('../../ocpp-1.6-schemas/DeleteCertificateResponse.json');

var _DeleteCertificateResponse2 = _interopRequireDefault(_DeleteCertificateResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var DeleteCertificate = exports.DeleteCertificate = function (_BaseCommand) {
  (0, _inherits3.default)(DeleteCertificate, _BaseCommand);

  function DeleteCertificate(values) {
    (0, _classCallCheck3.default)(this, DeleteCertificate);
    return (0, _possibleConstructorReturn3.default)(this, (DeleteCertificate.__proto__ || (0, _getPrototypeOf2.default)(DeleteCertificate)).call(this, _DeleteCertificate2.default, _DeleteCertificateResponse2.default, values));
  }

  return DeleteCertificate;
}(_BaseCommand3.default);
//# sourceMappingURL=DeleteCertificate.js.map