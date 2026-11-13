# Packet Tracer baseline observations

Observed November 4, 2026, in Packet Tracer 9.0.1 using `lab/Warehouse-current.pkt`.

## PC1 receiving scanner

`ipconfig` showed 192.168.10.11, mask 255.255.255.0, gateway 192.168.10.1.

The first four-probe ping to 192.168.20.10 timed out once and then returned three replies. After this warm-up, `ping -n 5 192.168.20.10` returned five of five replies, zero loss, TTL 127. Simulator-reported round-trip range was 0–9 ms. These values are simulation output, not a physical network benchmark.

Three browser loads displayed the expected records. The first used the root URL, and subsequent loads requested index.html with trial=2 and trial=3 query strings.

| Item | Description | Bin | Quantity |
| --- | --- | --- | --- |
| WH-1001 | Packing tape | A-01 | 24 |
| WH-1002 | Small shipping box | B-03 | 80 |
| WH-1003 | Safety gloves | C-02 | 36 |

PC1's display name was corrected from PC0 to PC1 before testing.

## PC2 picking scanner

`ipconfig` showed 192.168.10.12, mask 255.255.255.0, gateway 192.168.10.1. `ping -n 5 192.168.20.10` returned five of five replies, zero loss, TTL 127. Simulator-reported round-trip range was 0–19 ms, average 7 ms.

Three browser loads (root URL, index.html?trial=2, index.html?trial=3) displayed all three records, descriptions, bins and quantities correctly. PC2's display name was corrected from SCANNER2 to PC2. The working file was saved afterward.

## Acceptance scope

Both scanner connectivity and content checks passed. VLAN/trunk review, fault repetitions, and reopen checks must be recorded separately before the complete network acceptance test can pass.
