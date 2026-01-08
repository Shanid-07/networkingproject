/**
 * FortiGate NAT Order of Operation
 * VIP vs Policy NAT vs Central NAT
 * Enterprise-grade explanation
 */

function fortiNatOrderCommands(mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'FortiGate NAT Order Troubleshooting',
      checklist: [
        'Check if VIP exists and matches destination IP',
        'Verify firewall policy allows traffic (VIP alone is not enough)',
        'Confirm incoming interface matches VIP configuration',
        'Check if Central NAT is enabled (System → Settings)',
        'Verify no conflicting Policy NAT or IP Pool',
        'Run diagnose debug flow to confirm NAT decision'
      ]
    };
  }

  // CONCEPT MODE
  return {
    summary: 'FortiGate NAT Order of Operation',
    order: [
      '1️⃣ VIP (DNAT) – evaluated first',
      '2️⃣ Firewall Policy Match',
      '3️⃣ Source NAT (Policy NAT or IP Pool)',
      '4️⃣ Central NAT (if enabled)',
      '5️⃣ Routing decision'
    ],
    explanation: [
      'FortiGate always evaluates VIP (Destination NAT) BEFORE firewall policy',
      'VIP alone does NOT allow traffic – a firewall policy is mandatory',
      'Source NAT is applied only AFTER policy match',
      'If Central NAT is enabled, it overrides policy-based NAT',
      'Routing happens AFTER NAT decision, not before'
    ],
    gui: [
      'VIP: Policy & Objects → Virtual IPs',
      'Firewall Policy: Policy & Objects → Firewall Policy',
      'Central NAT: System → Settings → Central NAT'
    ],
    cli: [
      'show firewall vip',
      'show firewall policy',
      'show system settings | grep central-nat',
      'diagnose debug flow'
    ],
    commonMistakes: [
      'Creating VIP but forgetting firewall policy',
      'Wrong incoming interface on VIP',
      'Central NAT enabled but policy NAT configured',
      'Expecting routing to happen before NAT'
    ]
  };
}

module.exports = { fortiNatOrderCommands };
