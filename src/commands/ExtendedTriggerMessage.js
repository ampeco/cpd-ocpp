import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/ExtendedTriggerMessage.json';
import responseSchema from '../../ocpp-1.6-schemas/ExtendedTriggerMessageResponse.json';

export
class ExtendedTriggerMessage extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
