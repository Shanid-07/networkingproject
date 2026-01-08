/**
 * FortiGate GUI – DHCP Server
 * Phase E – GUI Engine
 */

function fortiGateGuiDHCPServer(intent) {
  if (intent.domain !== 'fortigate') return null;
  if (intent.topic !== 'DHCP_SERVER') return null;

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – DHCP Server Configuration',

    fortigate_gui: [
      'Go to **Network → Interfaces**',
      'Edit the **LAN interface**',
      'Enable **DHCP Server**',
      'Click **Create New**',
      'Set **Address Range** → <START_IP> – <END_IP>',
      'Set **Subnet Mask** → <SUBNET_MASK>',
      'Set **Default Gateway** → <GATEWAY_IP>',
      'Set **DNS Server** → <DNS_IP or Use System DNS>',
      'Set **Lease Time** → <SECONDS>',
      'Enable the DHCP server',
      'Click **OK / Apply**'
    ],

    common_mistakes: [
      'DHCP enabled on wrong interface',
      'Overlapping IP pool',
      'Gateway IP not matching interface IP',
      'Firewall policy blocking DHCP',
      'Multiple DHCP servers on same LAN'
    ],

    verification: [
      'Connect a client to LAN',
      'Check client received IP via DHCP',
      'Verify lease under **Monitor → DHCP Monitor**'
    ]
  };
}

module.exports = { fortiGateGuiDHCPServer };
