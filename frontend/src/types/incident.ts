export type Severity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type IncidentStatus =
  "OPEN" | "TRIGGERED" | "ACKNOWLEDGED" | "RESOLVED" | "CLOSED";

export type Incident = {
  id: string;
  title: string;
  service: string;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  createdAt: string;
  updatedAt: string;
};

export type IncidentEvent = {
  id: string;
  incidentId: string;
  type: string;
  message: string;
  timestamp: string;
};
