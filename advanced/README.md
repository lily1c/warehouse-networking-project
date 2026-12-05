# Advanced exercises in the confirmed project scope

Assol confirmed on November 4 that the September requirements' full scope is intended, including these exercises. They remain implementation deliverables even though the October SRS labels them optional. T08–T11 have no live run evidence. The December 4 assisted T12 diagnosis comparison is recorded in the [test results PDF](../docs/Warehouse_System_Test_Results_Assol_Abasova.pdf).

Run advanced profiles sequentially in the dedicated warehouse Linux environment. Do not use or modify the separate Lab 6 VM. Record exact versions, image architectures, resource allocations, commands, observed output, and recovery evidence.

| Exercise | Required implementation | Evidence |
| --- | --- | --- |
| Containerlab | Separate ARM64 client–router–server topology, with routed test subnets 10.60.10.0/24 and 10.60.20.0/24 after checking conflicts | Interface/routing output, successful HTTP path, one broken-path trial and recovery |
| Netmiko | Read-only collection from an exact supported reachable SSH target | Driver, target identity, interface/route output; Packet Tracer is not the live target |
| NetBox | Site, devices, interfaces, VLANs, prefixes and address assignments | API export compared with local inventory, including a deliberate mismatch |
| Batfish | Supported configuration snapshot with parse review and a reachability question | Before/after configuration change, parse warnings, expected and observed analysis; sample snapshots must be labeled |
| Manual AI diagnosis | Submit sanitized observed evidence from one completed fault for diagnosis and compare with the known cause | Prompt, response, evaluation of correct and unsupported suggestions; no autonomous changes |

## Feasibility checks before installation

- Containerlab needs Linux kernel networking and compatible images. Use native ARM64 images for the warehouse VM. See [official macOS guidance](https://containerlab.dev/macos/).
- Select the Netmiko driver only after confirming the target appears in its [supported platform list](https://github.com/ktbyers/netmiko/blob/develop/PLATFORMS.md) and testing its CLI. Do not assume a Linux shell and FRR CLI are interchangeable.
- NetBox requires database and cache services. Start from the [official community deployment](https://github.com/netbox-community/netbox-docker), review its development defaults and change local secrets before running. Keep credentials out of Git.
- Check the Batfish backend image's architecture and memory requirements before pulling it. The [setup guide](https://batfish.readthedocs.io/en/latest/getting_started.html) describes a Docker backend and Python client; that does not establish native M1 compatibility.
- If a local exercise fails feasibility, preserve the error and report it as blocked. Do not replace it with a research summary or a claimed pass.
