import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/GetLog.json';
import responseSchema from '../../ocpp-1.6-schemas/GetLogResponse.json';

export
class GetLog extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
