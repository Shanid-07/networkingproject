/**
 * FortiGate Traffic Flow Engine
 * Enterprise-grade packet processing model
 */

function fortiTrafficFlowCommands(input, mode) {

  // ===============================
  // CONCEPT MODE
  // ===============================
  if (mode === 'CONCEPT') {
    return {
      summary: 'FortiGate Traffic Flow – Packet Processing Order',
      flow: [
        '1️⃣ Packet arrives on ingress interface',
        '2️⃣ DNAT (VIP) check',
        '3️⃣ Routing lookup',
        '4️⃣ Firewall policy lookup (top-down)',
        '5️⃣ Security profiles (IPS, AV, Web Filter)',
        '6️⃣ SNAT (IP Pool / Interface NAT)',
        '7️⃣ Session creation',
        '8️⃣ Packet forwarded to egress interface'
      ],
      keyPoints: [
        'Firewall policy decides ALLOW or DENY',
        'NAT is tied to firewall policy',
        'Stateful inspection is default',
        'No policy = traffic dropped'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'FortiGate Traffic Flow Troubleshooting',
      checklist: [
        'Check incoming interface',
        'Check VIP / DNAT',
        'Check routing table',
        'Check firewall policy order',
        'Check address objects',
        'Check service (port)',
        'Check NAT settings',
        'Check UTM profiles'
      ],
      debugCommands: [
        'diagnose debug flow filter addr <ip>',
        'diagnose debug flow trace start 100',
        'diagnose debug enable'
      ]
    };
  }

  return { summary: 'Invalid mode for FortiGate Traffic Flow' };
}

module.exports = { fortiTrafficFlowCommands };
