export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8341" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-834-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mobilefarmforestryops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8341" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mobile Farm & Forestry Plant Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for scheduling, logistics coordination, equipment maintenance, and operator roster management for mobile farm and forestry plant crews (ISCO-08 8341)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mobile-farm-forestry-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorRoster": "entityId",
  "EquipmentServiceRecord": "entityId",
  "MaintenanceOrder": "entityId",
  "LogisticsSchedule": "entityId",
  "FarmForestrySite": "entityId",
  "SafetyComplianceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-operator-to-roster": {
    "objectType": "OperatorRoster",
    "primaryKey": "entityId"
  },
  "approve-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "log-equipment-service": {
    "objectType": "EquipmentServiceRecord",
    "primaryKey": "entityId"
  },
  "update-logistics-schedule": {
    "objectType": "LogisticsSchedule",
    "primaryKey": "entityId"
  },
  "record-safety-audit": {
    "objectType": "SafetyComplianceRecord",
    "primaryKey": "entityId"
  },
  "deactivate-farm-forestry-site": {
    "objectType": "FarmForestrySite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
