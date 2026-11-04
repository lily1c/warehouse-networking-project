# Warehouse project status

Updated November 4, 2026.

Assol explicitly confirmed the full September scope on November 4: Option B plus Containerlab, Netmiko, NetBox, Batfish, and the manual AI diagnosis exercise. The October SRS labels those exercises optional, but that reduction does not match the confirmed implementation request. Use September test IDs T01–T12 in `evidence/acceptance.csv`, with separate environment and security checks. The two environments remain separate. The unrelated Lab 6 VM must not be changed or used for this project.

## Completed preparation

- Private GitHub repository and initial Git history established.
- Assignment deadlines recorded.
- Equipment and materials budget prepared with a $0 baseline ceiling confirmed by Assol.
- Three configuration scenarios and requirement coverage documented in the workbook.
- Blank cumulative activity log prepared. Dates and hours require actual work records.
- Intended device inventory, four IOS configurations, and canonical inventory HTML prepared.
- Python inventory validator passes ten unit tests. Live network testing and the Git restoration exercise remain pending.
- Local Ansible deployment, HTTP checker, and monitoring configurations authored but not deployed.
- Packet Tracer and Linux build guides and advanced exercise requirements prepared.
- Existing `PracticalProject.pkt` copied without alteration to `lab/PracticalProject-original-unverified.pkt`; its contents are not verified.

## Environment observations

- macOS 15.2, build 24C101.
- UTM.app appears in Applications; guest configuration and functionality have not been inspected.
- Approximately 3.3 GiB host disk space available during the November 4 check.
- The supplied design identifies an M1 MacBook with 8 GB RAM. This has not been independently checked against system hardware information.
- Assol confirmed Packet Tracer is not installed. Cisco's official macOS download requires account login; sign-in has been opened for the user.

## Next implementation steps

1. Install Packet Tracer from Cisco after user login and license review. Inspect the original `.pkt` copy, then build or verify the selected topology and export actual device configuration text.
2. Provide adequate host storage or an already owned suitable external drive. Do not begin a new Linux download or VM disk allocation with the observed free space.
3. Verify an ARM64 guest with 2 vCPU, 3 GB RAM, and a 20 GB expanding disk. Record the actual guest address and versions.
4. Deploy the three-record Nginx inventory page, then local Ansible recovery.
5. Add Kuma, Prometheus, node exporter, and Grafana in stages. Restrict management access to the local lab.
6. Perform T01–T09 from the final SRS and retain observed results and evidence. No mandatory acceptance test is currently claimed as passed.
   Use September T01–T12 for the confirmed full scope, including all advanced exercises. The final SRS uses different IDs for environment, security and extensions; do not mix those numbering schemes.
7. Finalize user and system documentation against the working configuration and recorded startup and recovery procedures.

## Budget interpretation

All three cash configurations are $0. The minimum cost case preserves the mandatory stack but reduces concurrency. A 25% budget increase adds $0. No new hardware, cabling, connector, paid subscription, or cloud purchase is planned. Existing equipment and student effort have economic value but are not new cash outlays. Actual costs remain unreported.

The existing workbook is preliminary and reflects the earlier interpretation of advanced tools as optional. It needs revision for the confirmed full scope after implementation feasibility is established.
