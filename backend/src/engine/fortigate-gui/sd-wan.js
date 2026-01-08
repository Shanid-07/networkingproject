/**
 * FortiGate GUI – SD-WAN
 * Phase E – GUI Engine
 */

function fortiGateGuiSDWAN(intent) {
  if (intent.domain !== 'fortigate') return null;
  if (intent.topic !== 'SD_WAN') return null;

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – SD-WAN Configuration',

    fortigate_gui: [
      'Go to **Network → SD-WAN**',
      'Enable **SD-WAN**',
      'Click **Add Member**',
      'Select **WAN Interface** → <WAN_INTERFACE>',
      'Set **Gateway** → <ISP_GATEWAY>',
      'Set **Cost / Priority**',
      'Repeat for all WAN links',
      'Go to **SD-WAN Rules**',
      'Click **Create New**',
      'Set **Source** → <SOURCE_NETWORK>',
      'Set **Destination** → <DESTINATION>',
      'Set **Service** → <SERVICE>',
      'Select **Strategy** → Best Quality / Lowest Cost / Priority',
      'Click **OK**'
    ],

    common_mistakes: [
      'Default route still pointing to WAN interface',
      'SD-WAN rule order incorrect',
      'Health check not configured',
      'Wrong interface added as SD-WAN member',
      'Firewall policy not using SD-WAN zone'
    ],

    verification: [
      'Go to **Network → SD-WAN → Monitor**',
      'Verify link status (up/down)',
      'Check traffic steering via SD-WAN rules',
      'Disconnect one WAN and verify failover'
    ]
  };
}

module.exports = { fortiGateGuiSDWAN };
