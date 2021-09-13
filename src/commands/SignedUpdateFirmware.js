import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/SignedUpdateFirmware.json';
import responseSchema from '../../ocpp-1.6-schemas/SignedUpdateFirmwareResponse.json';

export
class SignedUpdateFirmware extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
