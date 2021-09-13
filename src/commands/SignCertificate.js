import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/SignCertificate.json';
import responseSchema from '../../ocpp-1.6-schemas/SignCertificateResponse.json';

export
class SignCertificate extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
