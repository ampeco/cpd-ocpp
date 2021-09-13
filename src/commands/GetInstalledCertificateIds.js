import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/GetInstalledCertificateIds.json';
import responseSchema from '../../ocpp-1.6-schemas/GetInstalledCertificateIdsResponse.json';

export
class GetInstalledCertificateIds extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
