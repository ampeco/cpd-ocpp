import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/CertificateSigned.json';
import responseSchema from '../../ocpp-1.6-schemas/CertificateSignedResponse.json';

export
class CertificateSigned extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
