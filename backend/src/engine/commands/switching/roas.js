/**
 * Router-on-a-Stick (ROAS)
 * Inter-VLAN routing using router subinterfaces
 */

function roasCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Router-on-a-Stick – Troubleshooting',

      troubleshooting: [
        'Verify switch port is in trunk mode',
        'Check correct VLAN IDs on subinterfaces',
        'Ensure encapsulation dot1q is configured',
        'Check native VLAN mismatch',
        'Verify host default gateway'
      ],

      verification: [
        'show interfaces trunk',
        'show ip interface brief',
        'show running-config interface'
      ]
    };
  }

  return {
    summary: 'Router-on-a-Stick – Inter-VLAN Routing Configuration',

    syntax_required: [
      { key: 'VLAN_ID', description: 'VLAN number (e.g. 10)' },
      { key: 'SUBINT', description: 'Router subinterface (e.g. Gig0/0.10)' },
      { key: 'GATEWAY_IP', description: 'Gateway IP for VLAN' },
      { key: 'SUBNET_MASK', description: 'Subnet mask' }
    ],

    theory: [
      'ROAS uses one physical router interface',
      'Each VLAN has one router subinterface',
      '802.1Q tagging identifies VLAN traffic'
    ],

    cisco: `
! ===== SWITCH =====
interface GigabitEthernet0/1
 switchport mode trunk

! ===== ROUTER =====
interface <SUBINT>
 encapsulation dot1Q <VLAN_ID>
 ip address <GATEWAY_IP> <SUBNET_MASK>
 no shutdown
`,

    interview_questions: [
      'Difference between ROAS and SVI?',
      'Why dot1q encapsulation is required?',
      'Can ROAS scale in enterprise networks?',
      'What happens if trunk fails?'
    ]
  };
}

module.exports = { roasCommands };
