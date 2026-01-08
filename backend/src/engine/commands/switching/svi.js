/**
 * SVI – Switch Virtual Interface
 * Inter-VLAN Routing on Layer 3 Switch
 */

function sviCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'SVI – Inter-VLAN Routing Troubleshooting',

      troubleshooting: [
        'Ensure VLAN exists and is active',
        'Verify SVI interface is not shutdown',
        'Check at least one access port is in that VLAN',
        'Ensure "ip routing" is enabled',
        'Verify host default gateway configuration'
      ],

      verification: [
        'show ip interface brief',
        'show vlan brief',
        'show running-config | section interface Vlan'
      ]
    };
  }

  return {
    summary: 'SVI – Inter-VLAN Routing Configuration',

    syntax_required: [
      { key: 'VLAN_ID', description: 'VLAN number (e.g. 10)' },
      { key: 'SVI_IP', description: 'Gateway IP address for VLAN' },
      { key: 'SUBNET_MASK', description: 'Subnet mask for VLAN' }
    ],

    theory: [
      'SVI provides Layer 3 gateway functionality on a switch',
      'Each VLAN requires one SVI',
      'Layer 3 switching is faster than Router-on-a-Stick'
    ],

    cisco: `
vlan <VLAN_ID>

interface Vlan<VLAN_ID>
 ip address <SVI_IP> <SUBNET_MASK>
 no shutdown

ip routing
`,

    verification: [
      'ping <SVI_IP>'
    ],

    interview_questions: [
      'Why SVI stays down/down?',
      'Difference between SVI and ROAS?',
      'Is ip routing required on L3 switch?',
      'Can SVI work without access ports?'
    ]
  };
}

module.exports = { sviCommands };
