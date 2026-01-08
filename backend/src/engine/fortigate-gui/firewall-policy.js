/**
 * FortiGate GUI – Firewall Policy
 * Phase E – GUI Engine
 */

function fortiGateGuiFirewallPolicy(intent) {
  if (intent.domain !== 'fortigate') return null;

  const input = intent.raw.toLowerCase();

  if (!input.includes('firewall') && !input.includes('policy')) {
    return null;
  }

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – Firewall Policy Configuration',

    fortigate_gui: [
      'Go to **Policy & Objects → Firewall Policy**',
      'Click **Create New**',
      'Set **Incoming Interface** → <SOURCE_INTERFACE>',
      'Set **Outgoing Interface** → <DEST_INTERFACE>',
      'Set **Source** → <SOURCE_ADDRESS>',
      'Set **Destination** → <DESTINATION_ADDRESS>',
      'Set **Service** → <SERVICE / PORT>',
      'Set **Action** → ACCEPT',
      'Enable **NAT** if internet-bound traffic',
      'Enable **Log Allowed Traffic**',
      'Click **OK**'
    ],

    common_mistakes: [
      'Wrong interface direction',
      'Policy order incorrect',
      'NAT enabled when using VIP',
      'Service mismatch',
      'Policy not logged for debugging'
    ]
  };
}

module.exports = { fortiGateGuiFirewallPolicy };
