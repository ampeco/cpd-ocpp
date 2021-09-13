'use strict';

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ExtendedTriggerMessage = undefined;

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

var _ExtendedTriggerMessage = require('../../ocpp-1.6-schemas/ExtendedTriggerMessage.json');

var _ExtendedTriggerMessage2 = _interopRequireDefault(_ExtendedTriggerMessage);

var _ExtendedTriggerMessageResponse = require('../../ocpp-1.6-schemas/ExtendedTriggerMessageResponse.json');

var _ExtendedTriggerMessageResponse2 = _interopRequireDefault(_ExtendedTriggerMessageResponse);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var ExtendedTriggerMessage = exports.ExtendedTriggerMessage = function (_BaseCommand) {
  (0, _inherits3.default)(ExtendedTriggerMessage, _BaseCommand);

  function ExtendedTriggerMessage(values) {
    (0, _classCallCheck3.default)(this, ExtendedTriggerMessage);
    return (0, _possibleConstructorReturn3.default)(this, (ExtendedTriggerMessage.__proto__ || (0, _getPrototypeOf2.default)(ExtendedTriggerMessage)).call(this, _ExtendedTriggerMessage2.default, _ExtendedTriggerMessageResponse2.default, values));
  }

  return ExtendedTriggerMessage;
}(_BaseCommand3.default);
//# sourceMappingURL=ExtendedTriggerMessage.js.map