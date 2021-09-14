import BaseCommand from './BaseCommand';
import requestSchema from '../../ocpp-1.6-schemas/SecurityEventNotification.json';
import responseSchema from '../../ocpp-1.6-schemas/SecurityEventNotificationResponse.json';

export const NOTIFICATION_TYPE_FIRMWARE_UPDATED = 'FirmwareUpdated';
export const NOTIFICATION_TYPE_FAILED_TO_AUTHENTICATE_AT_CENTRAL_SYSTEM = 'FailedToAuthenticateAtCentralSystem';
export const NOTIFICATION_TYPE_CENTRAL_SYSTEM_FAILED_TO_AUTHENTICATE = 'CentralSystemFailedToAuthenticate';
export const NOTIFICATION_TYPE_SETTING_SYSTEM_TIME = 'SettingSystemTime';
export const NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE = 'StartupOfTheDevice';
export const NOTIFICATION_TYPE_RESET_OR_REBOOT = 'ResetOrReboot';
export const NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED = 'SecurityLogWasCleared';
export const NOTIFICATION_TYPE_RECONFIGURATION_OF_SECURITY_PARAMETERS = 'ReconfigurationOfSecurityParameters';
export const NOTIFICATION_TYPE_MEMORY_EXHAUSTION = 'MemoryExhaustion';
export const NOTIFICATION_TYPE_INVALID_MESSAGES = 'InvalidMessages';
export const NOTIFICATION_TYPE_ATTEMPTED_REPLAY_ATTACKS = 'AttemptedReplayAttacks';
export const NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED = 'TamperDetectionActivated';
export const NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNATURE = 'InvalidFirmwareSignature';
export const NOTIFICATION_TYPE_INVALID_FIRMWARE_SIGNING_CERTIFICATE = 'InvalidFirmwareSigningCertificate';
export const NOTIFICATION_TYPE_INVALID_CENTRAL_SYSTEM_CERTIFICATE = 'InvalidCentralSystemCertificate';
export const NOTIFICATION_TYPE_INVALID_CHARGE_POINT_CERTIFICATE = 'InvalidChargePointCertificate';
export const NOTIFICATION_TYPE_INVALID_TLS_VERSION = 'InvalidTLSVersion';
export const NOTIFICATION_TYPE_INVALID_TLS_CIPHER_SUITE = 'InvalidTLSCipherSuite';

export const CRITICAL_NOTIFICATION_TYPES = [
  NOTIFICATION_TYPE_FIRMWARE_UPDATED,
  NOTIFICATION_TYPE_SETTING_SYSTEM_TIME,
  NOTIFICATION_TYPE_STARTUP_OF_THE_DEVICE,
  NOTIFICATION_TYPE_RESET_OR_REBOOT,
  NOTIFICATION_TYPE_SECURITY_LOG_WAS_CLEARED,
  NOTIFICATION_TYPE_MEMORY_EXHAUSTION,
  NOTIFICATION_TYPE_TAMPER_DETECTION_ACTIVATED,
];

export
class SecurityEventNotification extends BaseCommand {
  constructor (values) {
    super(requestSchema, responseSchema, values);
  }
}
