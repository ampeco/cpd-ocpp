import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/DeleteCertificate.json';
import responseSchema from '../../ocpp-1.6-schemas/DeleteCertificateResponse.json';

export
class DeleteCertificate extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
