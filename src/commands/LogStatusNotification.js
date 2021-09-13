import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/LogStatusNotification.json';
import responseSchema from '../../ocpp-1.6-schemas/LogStatusNotificationResponse.json';

export
class LogStatusNotification extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
