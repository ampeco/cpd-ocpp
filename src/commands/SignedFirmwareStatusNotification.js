import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/SignedFirmwareStatusNotification.json';
import responseSchema from '../../ocpp-1.6-schemas/SignedFirmwareStatusNotificationResponse.json';

export
class SignedFirmwareStatusNotification extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
