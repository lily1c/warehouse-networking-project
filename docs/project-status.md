# Warehouse project status

Updated December 5, 2026. All project links point to the [GitHub repository](https://github.com/lily1c/warehouse-networking-project).

## Observed

- The December 5 Packet Tracer retest verified all eight links, 5/5 replies from both scanners after warm-up, and a correct fresh PC1 page. The December 4 inventory test and isolated Git restoration passed. The [results PDF](Warehouse_System_Test_Results_Assol_Abasova.pdf) records these checks and their remaining gaps.

- [Packet Tracer 9.0.1 lab](<https://github.com/lily1c/warehouse-networking-project/blob/main/lab/Warehouse-current.pkt>) contains the warehouse topology. [Baseline notes](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-baseline-2026-11-04.md>) record five probes and three correct page loads from each scanner after address learning. VLAN/trunk review and save/reopen checks remain.
- [Fault notes](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-faults-2026-11-04.md>) record one PC1 link fault and one HTTP fault. Repetitions, both-client recovery and wrong-gateway testing remain.
- Ten address-validator tests passed on Nov 13. See [verification record](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/verification-2026-11-13.md>).
- [Linux inventory](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/linux-inventory.json>) now records the running, verified guest. See [Linux test evidence](https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/linux-lab-2026-11-13.md).

## Linux lab

The Warehouse Lab ARM64 guest now boots with shared NAT and a SCSI cloud-init disk. Nginx, Ansible, node exporter, Kuma, Prometheus and Grafana are installed and verified. Recovery detection measured 59.988 seconds down and 54.561 seconds up. All services and persistent monitoring data survived reboot. Host storage remains constrained.

## Remaining work

1. Complete VLAN/trunk and save/reopen checks.
2. Run the wrong-gateway test and repeat each fault twice, verifying both clients after recovery.
3. Retain the November 13 Linux results. On the new Mac, capture a standalone Nginx restart batch, repeat the reboot and monitoring checks, and record the 15-minute resource trial.
4. Complete the [confirmed advanced exercises](<https://github.com/lily1c/warehouse-networking-project/blob/main/advanced/README.md>).
5. Update the [acceptance checklist](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/acceptance.csv>) only with observed results.

Final runtime state: the verified VM was shut down cleanly after all tests because the Mac had only about 145 MiB free. Free several GiB on the host before restarting Warehouse Lab. This does not invalidate the recorded deployment, recovery or reboot results.

Start from the [Mac rebuild guide](rebuild-on-mac.md) and use the [remaining tests checklist](remaining-tests.md) to record the next runs.
