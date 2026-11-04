# Warehouse project status

Updated November 4, 2026.

The October 15 final design SRS is the controlling design reference. Earlier research and architecture documents explain prior alternatives. The baseline is Option B: a Packet Tracer network and a separate ARM64 Linux VM. Advanced tools and manual AI diagnosis are optional extensions in the final SRS.

## Completed preparation

- Private GitHub repository and initial Git history established.
- Assignment deadlines recorded.
- Equipment and materials budget prepared with a $0 baseline ceiling confirmed by Assol.
- Three configuration scenarios and requirement coverage documented in the workbook.
- Blank cumulative activity log prepared. Dates and hours require actual work records.

## Environment observations

- macOS 15.2, build 24C101.
- UTM.app appears in Applications; guest configuration and functionality have not been inspected.
- Approximately 3.3 GiB host disk space available during the November 4 check.
- The supplied design identifies an M1 MacBook with 8 GB RAM. This has not been independently checked against system hardware information.
- No Packet Tracer application appeared in the top-level Applications listing. This does not establish that it is absent elsewhere.

## Next implementation steps

1. Locate the working Packet Tracer installation and any existing `.pkt` file. Build or verify the selected topology and export device configuration text.
2. Provide adequate host storage or an already owned suitable external drive. Do not begin a new Linux download or VM disk allocation with the observed free space.
3. Verify an ARM64 guest with 2 vCPU, 3 GB RAM, and a 20 GB expanding disk. Record the actual guest address and versions.
4. Deploy the three-record Nginx inventory page, then local Ansible recovery.
5. Add Kuma, Prometheus, node exporter, and Grafana in stages. Restrict management access to the local lab.
6. Perform T01–T09 from the final SRS and retain observed results and evidence. No mandatory acceptance test is currently claimed as passed.
7. Finalize user and system documentation against the working configuration and recorded startup and recovery procedures.

## Budget interpretation

All three cash configurations are $0. The minimum cost case preserves the mandatory stack but reduces concurrency. A 25% budget increase adds $0. No new hardware, cabling, connector, paid subscription, or cloud purchase is planned. Existing equipment and student effort have economic value but are not new cash outlays. Actual costs remain unreported.
