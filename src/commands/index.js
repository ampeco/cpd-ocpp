import { Authorize } from './Authorize';
import { BootNotification } from './BootNotification';
import { CancelReservation } from './CancelReservation';
import { CertificateSigned } from './CertificateSigned';
import { ChangeAvailability } from './ChangeAvailability';
import { ChangeConfiguration } from './ChangeConfiguration';
import { ClearCache } from './ClearCache';
import { ClearChargingProfile } from './ClearChargingProfile';
import { DataTransfer } from './DataTransfer';
import { DeleteCertificate } from './DeleteCertificate';
import { DiagnosticsStatusNotification } from './DiagnosticsStatusNotification';
import { ExtendedTriggerMessage } from './ExtendedTriggerMessage';
import { FirmwareStatusNotification } from './FirmwareStatusNotification';
import { GetCompositeSchedule } from './GetCompositeSchedule';
import { GetConfiguration } from './GetConfiguration';
import { GetDiagnostics } from './GetDiagnostics';
import { GetInstalledCertificateIds } from './GetInstalledCertificateIds';
import { GetLocalListVersion } from './GetLocalListVersion';
import { GetLog } from './GetLog';
import { Heartbeat } from './Heartbeat';
import { InstallCertificate } from './InstallCertificate';
import { LogStatusNotification } from './LogStatusNotification';
import { MeterValues } from './MeterValues';
import { RemoteStartTransaction } from './RemoteStartTransaction';
import { RemoteStopTransaction } from './RemoteStopTransaction';
import { ReserveNow } from './ReserveNow';
import { Reset } from './Reset';
import { CRITICAL_NOTIFICATION_TYPES, SecurityEventNotification } from './SecurityEventNotification';
import { SendLocalList } from './SendLocalList';
import { SetChargingProfile } from './SetChargingProfile';
import { SignCertificate } from './SignCertificate';
import { SignedFirmwareStatusNotification } from './SignedFirmwareStatusNotification';
import { SignedUpdateFirmware } from './SignedUpdateFirmware';
import { StartTransaction } from './StartTransaction';
import { StatusNotification } from './StatusNotification';
import { StopTransaction } from './StopTransaction';
import { TriggerMessage } from './TriggerMessage';
import { UnlockConnector } from './UnlockConnector';
import { UpdateFirmware } from './UpdateFirmware';

export default {
  Authorize,
  BootNotification,
  CancelReservation,
  CertificateSigned,
  ChangeAvailability,
  ChangeConfiguration,
  ClearCache,
  ClearChargingProfile,
  DataTransfer,
  DeleteCertificate,
  DiagnosticsStatusNotification,
  ExtendedTriggerMessage,
  FirmwareStatusNotification,
  GetCompositeSchedule,
  GetConfiguration,
  GetDiagnostics,
  GetInstalledCertificateIds,
  GetLocalListVersion,
  GetLog,
  Heartbeat,
  InstallCertificate,
  LogStatusNotification,
  MeterValues,
  RemoteStartTransaction,
  RemoteStopTransaction,
  ReserveNow,
  Reset,
  SecurityEventNotification,
  SendLocalList,
  SetChargingProfile,
  SignCertificate,
  SignedFirmwareStatusNotification,
  SignedUpdateFirmware,
  StartTransaction,
  StatusNotification,
  StopTransaction,
  TriggerMessage,
  UnlockConnector,
  UpdateFirmware
};

export
const CHARGE_POINT_COMMANDS = {
  Authorize,
  BootNotification,
  DataTransfer,
  DiagnosticsStatusNotification,
  FirmwareStatusNotification,
  Heartbeat,
  LogStatusNotification,
  MeterValues,
  SecurityEventNotification,
  SignCertificate,
  SignedFirmwareStatusNotification,
  StartTransaction,
  StatusNotification,
  StopTransaction
};

export
const CENTRAL_SYSTEM_COMMANDS = {
  CancelReservation,
  CertificateSigned,
  ChangeAvailability,
  ChangeConfiguration,
  ClearCache,
  ClearChargingProfile,
  DataTransfer,
  DeleteCertificate,
  ExtendedTriggerMessage,
  GetCompositeSchedule,
  GetConfiguration,
  GetDiagnostics,
  GetInstalledCertificateIds,
  GetLocalListVersion,
  GetLog,
  InstallCertificate,
  RemoteStartTransaction,
  RemoteStopTransaction,
  ReserveNow,
  Reset,
  SendLocalList,
  SetChargingProfile,
  SignedUpdateFirmware,
  TriggerMessage,
  UnlockConnector,
  UpdateFirmware
};

export
const SECURITY_EVENT_NOTIFICATION_CRITICAL_TYPES = CRITICAL_NOTIFICATION_TYPES;
