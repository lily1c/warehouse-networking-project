# Warehouse Networking Project

Author: Assol Abasova

Course project repository for the warehouse network design, implementation planning, budget, and user and system documentation.

The selected design uses Packet Tracer and a separate local ARM64 Linux VM. The confirmed new-purchase budget is $0. See [current status and next steps](docs/project-status.md) and the [submission workbook](outputs/networking-budget/Warehouse_Project_Budget_Assol_Abasova.xlsx).

The confirmed implementation scope includes the [advanced exercises](advanced/README.md). The budget workbook is preliminary and needs to reflect that expanded scope.

## Build and verify

Start with [Packet Tracer setup](docs/packet-tracer-build.md), then [the dedicated Linux lab](docs/linux-build.md). Do not use or modify the unrelated Lab 6 VM.

The intended configurations in `configs/` have not been applied to simulated devices. The Linux deployment and monitoring files have not yet run in a guest. Track observed results in `evidence/acceptance.csv`.

Run the completed inventory checks from the project root:

```sh
python3 -m unittest discover -s tests -v
python3 src/validate_inventory.py data/inventory.json
```

## Project files

- `docs/`: requirements, design, user guide, and system administration documentation.
- `budget/`: equipment and materials estimates, sources, minimum cost scenario, and a scenario with 25% additional budget.
- `activity-log/`: cumulative records of actual project work.
- `diagrams/`: network and system architecture diagrams.
- `source-references/`: project proposals and design reference documents.
- `src/`: implementation files, if applicable.

## Submission plan

See [assignment timeline](docs/assignment-timeline.md). Budget figures and implementation status will be verified against the supplied project design documents before submission.

Activity log entries must reflect actual work dates and durations. Assignment dates alone do not establish time worked.
