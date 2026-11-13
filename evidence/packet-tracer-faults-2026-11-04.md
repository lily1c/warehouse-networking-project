# Packet Tracer fault observations

Observed November 4, 2026. These are partial trials, not completion of the required two repetitions per fault or both-client recovery checks.

## Link fault trial 1

From a working network, S2 FastEthernet0/4 was shut down. IOS reported the interface administratively down and its line protocol down. This is the current WEB1 access port, rather than the originally proposed F0/1.

PC1 `ping -n 2 192.168.20.10` returned two timeouts and 100% loss. PC1's fresh browser request returned `Request Timeout`.

S2 F0/4 was restored with `no shutdown`. IOS reported up/up. PC1's retest returned two of two replies with zero loss, and the browser displayed all three correct inventory records again.

## HTTP service fault trial 1

An initial accessibility action appeared to select Off but did not persist the HTTP service change. A fresh server inspection showed HTTP still on. That attempt is excluded from the test result.

HTTP was then disabled using its visible service switch. PC1's fresh request to index.html?fault=service1b returned `Server Reset Connection`. While HTTP was off, PC1's two-probe ping to WEB1 returned both replies with zero loss. This distinguishes application failure from link failure.

HTTP was restored using the visible On switch. PC1 requested index.html?recovery=service1 and displayed all three correct records, descriptions, bins and quantities.

## Required remaining evidence

Finish the wrong-gateway trial and repeat every fault twice from a restored baseline. Verify both scanners recover after each trial. Capture Syslog link events if supported, actual configurations, and the reopen test. Never save a deliberate fault as the final baseline.
