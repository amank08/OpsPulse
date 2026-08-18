import { Incident } from "@/types/incident";

export const incidents: Incident[] = [
  {
    id: "INC-1001",
    title: "Database Connection Timeout",
    service: "Payment API",
    description:
      "Payment service is unable to establish connections to the primary database",
    severity: "CRITICAL",
    status: "OPEN",
    createdAt: "2026-08-17T18:03:00Z",
    updatedAt: "2026-08-17T18:05:00Z",
  },
  {
    id: "INC-1002",
    title: "Elevated Authentication Failures",
    service: "Authentication Service",
    description:
      "Login failures have exceeded the normal threshold for the service.",
    severity: "HIGH",
    status: "ACKNOWLEDGED",
    createdAt: "2026-08-17T17:40:00Z",
    updatedAt: "2026-08-17T17:55:00Z",
  },
];
