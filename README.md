# Warehouse Networking Project

Author: Assol Abasova

Warehouse VLAN network, Linux service lab, automation, monitoring, and operating documentation.

## Start on another Mac

1. [Rebuild on another Mac](docs/rebuild-on-mac.md) for installation, cloning, and the Apple Silicon or Intel setup.
2. [Run the remaining tests](docs/remaining-tests.md) for the simulator faults, Linux restart checks, and acceptance criteria.
3. [Download the system test results PDF](docs/Warehouse_System_Test_Results_Assol_Abasova.pdf) for the recorded results through December 5, 2026.

## Project files

- [Operating documentation (PDF)](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/Warehouse_Project_Documentation_Assol_Abasova.pdf>) and [source](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/warehouse-operations.md>)
- [Current project status](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/project-status.md>), [Packet Tracer build](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/packet-tracer-build.md>), [Linux build](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/linux-build.md>)
- [Saved Packet Tracer topology](<https://github.com/lily1c/warehouse-networking-project/blob/main/lab/Warehouse-current.pkt>), [device inventory](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/inventory.json>), [Linux lab inventory/status](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/linux-inventory.json>)
- [Recorded baseline](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-baseline-2026-11-04.md>), [fault trials](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-faults-2026-11-04.md>), [acceptance checklist](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/acceptance.csv>)
- [Configurations](<https://github.com/lily1c/warehouse-networking-project/tree/main/configs>), [source and tests](<https://github.com/lily1c/warehouse-networking-project/tree/main/src>), [Ansible](<https://github.com/lily1c/warehouse-networking-project/blob/main/automation/deploy.yml>), [monitoring configuration](<https://github.com/lily1c/warehouse-networking-project/tree/main/monitoring>), [budget workbook](<https://github.com/lily1c/warehouse-networking-project/blob/main/outputs/networking-budget/Warehouse_Project_Budget_Assol_Abasova.xlsx>), [advanced exercises](<https://github.com/lily1c/warehouse-networking-project/blob/main/advanced/README.md>)

## Status

Packet Tracer scanner checks and partial fault trials are documented. Ten Python validator tests pass. The original Linux lab was verified on November 13 for inventory HTTP, Ansible idempotence/recovery, Kuma outage timing, Prometheus/Grafana metrics, and reboot persistence. See [Linux verification](https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/linux-lab-2026-11-13.md). See [project status](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/project-status.md>).

Run checks locally: `python3 -m unittest discover -s tests -v` and `python3 src/validate_inventory.py data/inventory.json`. These validate intended inventory data, not a live network.
