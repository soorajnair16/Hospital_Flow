# Architecture Overview

## Mission

The platform provides hospital engineering, IT, and cybersecurity teams with a shared operational picture across biomedical devices, workstations, servers, and network infrastructure.

## Design Principles

- Treat biomedical assets and IT assets as first-class monitored entities
- Keep the MVP operational with low-friction deployment and realistic demo data
- Separate ingestion, alerting, analytics, maintenance, and presentation for future scale
- Preserve a secure telemetry path for endpoint and gateway agents

## Logical Layers

### 1. Edge Collection

- Lightweight Windows/Linux agents collect heartbeat metrics, process health, and USB signals
- Biomedical gateway collectors aggregate non-traditional assets that may not support direct agents
- Network sensors contribute SNMP observations, VLAN context, and packet-derived anomalies

### 2. Service Plane

- `auth_service`: RBAC, token issuance, MFA integration points
- `telemetry_service`: asset registration, heartbeat ingestion, online/offline state
- `alert_service`: failure, disconnect, and cyber alert evaluation
- `analytics_service`: anomaly scoring, predictive maintenance summaries
- `network_service`: topology, VLAN, exposed port, and rogue device views
- `maintenance_service`: calibration schedules, service ownership, work history
- `gateway`: dashboard aggregation and live WebSocket streaming

### 3. Experience Layer

- Next.js dashboard for NOC / SOC / biomedical engineering workflows
- Live hospital map with zone risk coloring
- Alert queue and device table for triage

## Data Flow

```mermaid
sequenceDiagram
    participant Agent as Endpoint Agent
    participant Telemetry as Telemetry Service
    participant Alert as Alert Engine
    participant Analytics as AI Analytics
    participant Maint as Maintenance Engine
    participant Gateway as API Gateway
    participant UI as Dashboard

    Agent->>Telemetry: POST telemetry heartbeat
    Telemetry->>Alert: Evaluate device state
    Telemetry->>Analytics: Update anomaly features
    Telemetry->>Maint: Refresh service risk
    Alert->>Gateway: Active alerts
    Analytics->>Gateway: Failure probability + anomaly summary
    Maint->>Gateway: Upcoming service windows
    Gateway-->>UI: REST snapshot
    Gateway-->>UI: WebSocket updates
```

## Suggested Production Evolution

### Storage

- PostgreSQL for inventory, maintenance history, and user data
- Redis for fast state caching and WebSocket fan-out
- Object storage for packet samples, logs, and audit exports

### Messaging

- Kafka or NATS for telemetry events
- Dead-letter queue for malformed or suspicious agent payloads

### Security Controls

- Mutual TLS for all agents and gateways
- Signed agent enrollment with certificate rotation
- MFA and SSO for operator access
- Audit logs for login, alert acknowledgement, and isolation actions

### Hospital-Specific Integrations

- CMMS or ticketing integration for service dispatch
- HL7/FHIR references for device-to-clinical-context mapping
- Biomedical inventory feeds for calibration and warranty metadata

