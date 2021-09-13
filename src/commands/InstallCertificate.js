import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/InstallCertificate.json';
import responseSchema from '../../ocpp-1.6-schemas/InstallCertificateResponse.json';

export
class InstallCertificate extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
