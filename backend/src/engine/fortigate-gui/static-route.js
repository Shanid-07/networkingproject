/**
 * FortiGate GUI – Static Route
 * Phase E – GUI Engine
 */

function fortiGateGuiStaticRoute(intent) {
  if (intent.domain !== 'fortigate') return null;

  const input = intent.raw.toLowerCase();

  if (
    !input.includes('static route') &&
    !input.includes('route')
  ) {
    return null;
  }

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – Static Route Configuration',

    fortigate_gui: [
      'Go to **Network → Static Routes**',
      'Click **Create New**',
      'Set **Destination** → <DESTINATION_SUBNET>/<MASK>',
      'Set **Gateway** → <NEXT_HOP_IP>',
      'Select **Interface** → <OUTGOING_INTERFACE>',
      'Set **Administrative Distance** (optional)',
      'Enable **Status**',
      'Click **OK**'
    ],

    verification: [
      'Go to **Network → Static Routes** and verify route exists',
      'Check **Routing Monitor**',
      'Test connectivity using **ping** or **traceroute**'
    ],

    common_mistakes: [
      'Wrong outgoing interface',
      'Incorrect next-hop IP',
      'Overlapping routes with lower distance',
      'Route disabled',
      'No return route'
    ]
  };
}

module.exports = { fortiGateGuiStaticRoute };
