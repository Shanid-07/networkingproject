/**
 * FortiGate GUI – Interface Troubleshooting (TAC Style)
 */

function fortiGateGuiInterfaceTroubleshooting(intent) {
  if (
    intent.domain !== 'fortigate' ||
    intent.topic !== 'INTERFACE' ||
    intent.mode !== 'TROUBLESHOOTING'
  ) {
    return null;
  }

  return {
    fortigate_gui: {
      title: 'FortiGate Interface Troubleshooting – Decision Tree',

      decision_tree: [
        {
          question: 'Is the interface physically UP?',
          check: 'Network → Interfaces → Status',
          if_no: [
            'Check cable / SFP',
            'Verify switch port is up',
            'Check interface is enabled'
          ]
        },
        {
          question: 'Does the interface have an IP address?',
          check: 'Network → Interfaces → IP/Netmask',
          if_no: [
            'Assign static IP or enable DHCP',
            'Apply and save configuration'
          ]
        },
        {
          question: 'Is correct role assigned (LAN/WAN)?',
          check: 'Interface Role field',
          if_no: [
            'Change role to correct value',
            'Re-check firewall policies'
          ]
        },
        {
          question: 'Is administrative access enabled?',
          check: 'HTTPS / PING / SSH access',
          if_no: [
            'Enable required access',
            'Apply changes'
          ]
        },
        {
          question: 'Is traffic blocked by firewall policy?',
          check: 'Policy & Objects → Firewall Policy',
          if_no: [
            'Create policy from source to destination',
            'Enable NAT if required'
          ]
        }
      ],

      common_causes: [
        'Interface administratively down',
        'Wrong interface role',
        'No firewall policy',
        'Wrong zone membership',
        'Incorrect VLAN ID'
      ],

      verification: [
        'Ping gateway from FortiGate',
        'Use Policy Lookup tool',
        'Check Forward Traffic logs'
      ]
    }
  };
}

module.exports = { fortiGateGuiInterfaceTroubleshooting };
