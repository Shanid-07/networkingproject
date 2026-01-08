/**
 * FortiGate GUI – Static NAT (VIP)
 * Phase E – GUI Engine
 */

function fortiGateGuiStaticNATVIP(intent) {
  if (intent.domain !== 'fortigate') return null;

  // Match all common user phrasings
  const keywords = [
    'static nat',
    'vip',
    'virtual ip',
    'port forwarding',
    'dnat'
  ];

  const input = intent.raw?.toLowerCase?.() || '';

  const matched = keywords.some(k => input.includes(k));
  if (!matched) return null;

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – Static NAT (Virtual IP / VIP)',

    fortigate_gui: [
      'Go to **Policy & Objects → Virtual IPs**',
      'Click **Create New → Virtual IP**',
      'Enter **Name** (example: WEB-SERVER-VIP)',
      'Set **Interface** → WAN interface',
      'Set **External IP Address** → <PUBLIC_IP>',
      'Set **Mapped IP Address** → <PRIVATE_SERVER_IP>',
      'Enable **Port Forwarding** if required',
      'Set **External Service Port** → <PUBLIC_PORT>',
      'Set **Map to Port** → <PRIVATE_PORT>',
      'Click **OK**',
      '',
      'Now go to **Policy & Objects → Firewall Policy**',
      'Create a new policy:',
      '  Incoming Interface → WAN',
      '  Outgoing Interface → LAN',
      '  Source → all (or restricted)',
      '  Destination → VIP object',
      '  Service → HTTP/HTTPS/custom',
      '  Action → ACCEPT',
      '  NAT → DISABLED (VIP already does NAT)',
      'Click **OK**'
    ],

    common_mistakes: [
      'VIP created but no firewall policy allows it',
      'Wrong incoming interface selected',
      'Port forwarding enabled but service mismatch',
      'NAT mistakenly enabled in firewall policy',
      'ISP blocking inbound ports'
    ]
  };
}

module.exports = { fortiGateGuiStaticNATVIP };
