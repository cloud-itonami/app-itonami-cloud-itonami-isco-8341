import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objOperatorRoster = defineObject({
  apiName: "OperatorRoster",
  displayName: "Operator Roster",
  pluralDisplayName: "Operator Rosters",
  description: "A roster record tracking which operators are assigned to mobile plant crews for a given work period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    workPeriodStart: ts(),
    workPeriodEnd: ts(),
    operatorCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentServiceRecord = defineObject({
  apiName: "EquipmentServiceRecord",
  displayName: "Equipment Service Record",
  pluralDisplayName: "Equipment Service Records",
  description: "A record of maintenance or service performed on a mobile farm or forestry plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    serviceDate: ts(),
    serviceType: str(),
    costAmount: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A maintenance order coordinating repair or upkeep work for mobile plant equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    priority: str(),
    estimatedHours: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsSchedule = defineObject({
  apiName: "LogisticsSchedule",
  displayName: "Logistics Schedule",
  pluralDisplayName: "Logistics Schedules",
  description: "A schedule coordinating transport and logistics movements for mobile plant equipment and crews.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeDescription: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    distanceKm: dbl(),
    isOnTime: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarmForestrySite = defineObject({
  apiName: "FarmForestrySite",
  displayName: "Farm & Forestry Site",
  pluralDisplayName: "Farm & Forestry Sites",
  description: "A physical site (farm or forestry area) where mobile plant operations are conducted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteType: str(),
    areaHectares: dbl(),
    lastInspection: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyComplianceRecord = defineObject({
  apiName: "SafetyComplianceRecord",
  displayName: "Safety Compliance Record",
  pluralDisplayName: "Safety Compliance Records",
  description: "A record tracking safety compliance and audit events for farm and forestry operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    auditDate: ts(),
    findingsCount: int(),
    severityScore: dbl(),
    isRemediated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorRosterAssignedToSite = defineLink({
  apiName: "operatorRosterAssignedToSite",
  one: {
    object: objOperatorRoster,
    metadata: {
      apiName: "rosters",
      displayName: "rosters",
      pluralDisplayName: "rosters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmForestrySite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentServiceRecordForMaintenanceOrder = defineLink({
  apiName: "equipmentServiceRecordForMaintenanceOrder",
  one: {
    object: objEquipmentServiceRecord,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "maintenanceOrder",
      displayName: "maintenanceOrder",
      pluralDisplayName: "maintenanceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceOrderScheduledOnLogistics = defineLink({
  apiName: "maintenanceOrderScheduledOnLogistics",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsSchedule,
    metadata: {
      apiName: "logisticsSchedule",
      displayName: "logisticsSchedule",
      pluralDisplayName: "logisticsSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFarmForestrySiteHasSafetyRecord = defineLink({
  apiName: "farmForestrySiteHasSafetyRecord",
  one: {
    object: objFarmForestrySite,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyComplianceRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogisticsScheduleCoversSite = defineLink({
  apiName: "logisticsScheduleCoversSite",
  one: {
    object: objLogisticsSchedule,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmForestrySite,
    metadata: {
      apiName: "siteRef5",
      displayName: "siteRef5",
      pluralDisplayName: "siteRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignOperatorToRoster = defineCreateObjectAction({
  objectType: objOperatorRoster,
  apiName: "assign-operator-to-roster",
  displayName: "Assign Operator to Roster",
  description: "Assigns an operator to an active roster for a specified work period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    workPeriodStart: reqTs(),
    workPeriodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "approve-maintenance-order",
  displayName: "Approve Maintenance Order",
  description: "Approves a pending maintenance order through the governor gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    priority: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEquipmentService = defineCreateObjectAction({
  objectType: objEquipmentServiceRecord,
  apiName: "log-equipment-service",
  displayName: "Log Equipment Service",
  description: "Records a completed equipment service event with cost and type details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentId: reqStr(),
    serviceDate: reqTs(),
    serviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLogisticsSchedule = defineCreateObjectAction({
  objectType: objLogisticsSchedule,
  apiName: "update-logistics-schedule",
  displayName: "Update Logistics Schedule",
  description: "Updates departure or arrival times on an active logistics schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeDescription: reqStr(),
    departureTime: reqTs(),
    arrivalTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyComplianceRecord,
  apiName: "record-safety-audit",
  displayName: "Record Safety Audit",
  description: "Logs a new safety audit event with findings and severity scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    auditDate: reqTs(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateFarmForestrySite = defineCreateObjectAction({
  objectType: objFarmForestrySite,
  apiName: "deactivate-farm-forestry-site",
  displayName: "Deactivate Farm & Forestry Site",
  description: "Marks a site as inactive, halting further scheduling and logistics assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    siteType: reqStr(),
    areaHectares: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
