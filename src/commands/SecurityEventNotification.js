import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/SecurityEventNotification.json';
import responseSchema from '../../ocpp-1.6-schemas/SecurityEventNotificationResponse.json';

export
class SecurityEventNotification extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
