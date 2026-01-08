/**
 * DTP – Dynamic Trunking Protocol
 * Cisco proprietary
 */

function dtpCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'DTP – Troubleshooting',

      troubleshooting: [
        'Verify trunk negotiation mode on both ends',
        'Check if one side is forced access',
        'Ensure DTP is disabled where required',
        'Check for native VLAN mismatch'
      ],

      verification: [
        'show interfaces switchport',
        'show running-config interface <INTERFACE>'
      ]
    };
  }

  return {
    summary: 'DTP – Trunk Negotiation Control',

    syntax_required: [
      { key: 'INTERFACE', description: 'Switch interface (e.g. Gi0/1)' }
    ],

    theory: [
      'DTP dynamically negotiates trunking between Cisco switches',
      'Auto/desirable modes can cause unexpected trunks',
      'Best practice: disable DTP explicitly'
    ],

    cisco: `
interface <INTERFACE>
 switchport mode trunk
 switchport nonegotiate
`,

    verification: [
      'show interfaces trunk',
      'show interfaces switchport'
    ],

    interview_questions: [
      'Difference between dynamic auto and dynamic desirable?',
      'Why is switchport nonegotiate recommended?',
      'Does DTP work with non-Cisco switches?'
    ]
  };
}

module.exports = { dtpCommands };
