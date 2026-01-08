/**
 * Cisco vs FortiGate Packet Flow Engine
 * Concept + Troubleshooting
 * Enterprise-grade comparison
 */

function ciscoVsFortiPacketFlow(mode) {

  // ===============================
  // CONCEPT MODE
  // ===============================
  if (mode === 'CONCEPT') {
    return {
      summary: 'Cisco vs FortiGate Packet Flow – Architectural Comparison',
      cisco: [
        '1️⃣ Ingress Interface',
        '2️⃣ CEF lookup (routing decision)',
        '3️⃣ Inbound ACL',
        '4️⃣ NAT (Pre-routing / Post-routing)',
        '5️⃣ Crypto ACL match (VPN)',
        '6️⃣ QoS / Inspection',
        '7️⃣ Egress Interface'
      ],
      fortigate: [
        '1️⃣ Ingress Interface',
        '2️⃣ DNAT (VIP)',
        '3️⃣ Routing lookup',
        '4️⃣ Firewall Policy match',
        '5️⃣ Security Profiles (UTM)',
        '6️⃣ SNAT',
        '7️⃣ Egress Interface'
      ],
      keyDifferences: [
        'Cisco uses route lookup BEFORE NAT (mostly)',
        'FortiGate applies DNAT BEFORE routing',
        'Cisco ACLs are interface-based',
        'FortiGate policies are zone-to-zone',
        'FortiGate is always stateful'
      ],
      interviewTip: 'Most FortiGate issues are firewall-policy or NAT-order related, not routing'
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  return {
    summary: 'Why traffic works on Cisco but fails on FortiGate',
    checklist: [
      'Check VIP (DNAT) exists and matches destination IP',
      'Verify correct incoming interface in firewall policy',
      'Ensure policy order (top-down match)',
      'Confirm SNAT is enabled if required',
      'Check security profiles blocking traffic',
      'Run diag debug flow on FortiGate'
    ],
    ciscoVsFortiDebug: {
      cisco: 'show ip cef, show access-lists, show crypto ipsec sa',
      fortigate: 'diag debug flow, diag sniffer packet'
    },
    goldenRule: 'On FortiGate, NO firewall policy = NO traffic (even if routing is correct)'
  };
}

module.exports = { ciscoVsFortiPacketFlow };
