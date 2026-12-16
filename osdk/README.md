<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kintai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kintai-v1`
- **Display Name**: Kintai Attendance Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kintaiAttendanceGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kintaiAttendanceGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PunchRecord` (PK: `entityId`) — An immutable timestamped clock-in or clock-out event captured from a terminal or edge endpoint.
- `WorkedSpan` (PK: `entityId`) — A paired interval between a clock-in and clock-out, computed by the shift capability library.
- `AttendancePeriod` (PK: `entityId`) — A weekly or bi-weekly attendance aggregation subject to governor certification.
- `ShiftSchedule` (PK: `entityId`) — A roster entry assigning expected working hours to a worker for a given day.
- `StatutoryRule` (PK: `entityId`) — A jurisdiction-specific labor law rule evaluated by the governor during period certification.
- `AuditLedgerEntry` (PK: `entityId`) — An append-only immutable record of a governance decision or state transition.
