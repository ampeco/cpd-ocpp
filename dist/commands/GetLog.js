'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GetLog = undefined;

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

var _GetLog = require('../../ocpp-1.6-schemas/GetLog.json');

var _GetLog2 = _interopRequireDefault(_GetLog);

var _GetLogResponse = require('../../ocpp-1.6-schemas/GetLogResponse.json');

var _GetLogResponse2 = _interopRequireDefault(_GetLogResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var GetLog = exports.GetLog = function (_BaseCommand) {
  (0, _inherits3.default)(GetLog, _BaseCommand);

  function GetLog(values) {
    (0, _classCallCheck3.default)(this, GetLog);
    return (0, _possibleConstructorReturn3.default)(this, (GetLog.__proto__ || (0, _getPrototypeOf2.default)(GetLog)).call(this, _GetLog2.default, _GetLogResponse2.default, values));
  }

  return GetLog;
}(_BaseCommand3.default);
//# sourceMappingURL=GetLog.js.map