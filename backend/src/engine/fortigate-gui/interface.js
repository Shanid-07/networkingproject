/**
 * FortiGate GUI – Interface Configuration
 */

function fortiGateGuiInterface(intent) {
  if (
    intent.domain !== 'fortigate' ||
    intent.topic !== 'INTERFACE' ||
    intent.mode !== 'CONFIG'
  ) {
    return null;
  }

  return {
    summary: 'FortiGate GUI – Interface Configuration',

    fortigate_gui: {
      lan_interface: [
        'Go to Network → Interfaces',
        'Click Create New → Interface',
        'Type: Physical Interface',
        'Interface Name: LAN',
        'Role: LAN',
        'Addressing Mode: Static',
        'Set IP / Subnet',
        'Enable Administrative Access (HTTPS, PING)',
        'Click OK'
      ],

      wan_interface: [
        'Go to Network → Interfaces',
        'Edit WAN interface',
        'Role: WAN',
        'Addressing: DHCP or Static',
        'Enable NAT (if Internet-facing)',
        'Enable PING for testing',
        'Click OK'
      ],

      vlan_interface: [
        'Go to Network → Interfaces',
        'Create New → Interface',
        'Type: VLAN',
        'Select Physical Interface',
        'Enter VLAN ID',
        'Assign IP address',
        'Set Role (LAN)',
        'Click OK'
      ]
    },

    common_mistakes: [
      'Wrong interface role',
      'No firewall policy after interface creation',
      'No IP address configured',
      'Administrative access disabled'
    ]
  };
}

module.exports = { fortiGateGuiInterface };
