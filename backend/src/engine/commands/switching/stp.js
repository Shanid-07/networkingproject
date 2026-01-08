/**
 * STP – Spanning Tree Protocol
 * Loop prevention in Layer 2 networks
 */

function stpCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'STP – Troubleshooting',

      troubleshooting: [
        'Check root bridge using show spanning-tree',
        'Verify port roles (root / designated / blocked)',
        'Check for PortFast on trunk ports (wrong)',
        'Verify BPDU Guard is not shutting down ports'
      ],

      verification: [
        'show spanning-tree',
        'show spanning-tree vlan <VLAN_ID>',
        'show interfaces status err-disabled'
      ]
    };
  }

  return {
    summary: 'STP – Loop Prevention & Root Bridge Control',

    syntax_required: [
      { key: 'VLAN_ID', description: 'VLAN number (e.g. 10)' },
      { key: 'PRIORITY', description: 'Bridge priority (e.g. 4096)' },
      { key: 'INTERFACE', description: 'Access interface (e.g. Gi0/1)' }
    ],

    theory: [
      'STP prevents Layer 2 loops by blocking redundant paths',
      'Root bridge is elected using lowest priority + MAC',
      'PortFast should only be used on access ports'
    ],

    cisco: `
spanning-tree vlan <VLAN_ID> priority <PRIORITY>

interface <INTERFACE>
 spanning-tree portfast
 spanning-tree bpduguard enable
`,

    verification: [
      'show spanning-tree',
      'show spanning-tree vlan <VLAN_ID>'
    ],

    interview_questions: [
      'How is STP root bridge elected?',
      'Difference between STP and RSTP?',
      'Why PortFast is dangerous on trunk ports?',
      'What triggers BPDU Guard?'
    ]
  };
}

module.exports = { stpCommands };
