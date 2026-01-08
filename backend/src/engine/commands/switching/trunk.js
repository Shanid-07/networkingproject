/**
 * Trunk Configuration & Troubleshooting
 * CCNA / CCNP aligned
 */

function trunkCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Trunk – Troubleshooting',

      troubleshooting: [
        'Verify both ends are set to trunk',
        'Check allowed VLAN list',
        'Verify native VLAN matches on both sides',
        'Confirm encapsulation is dot1q',
        'Check if DTP is causing mismatch'
      ],

      verification: [
        'show interfaces trunk',
        'show running-config interface <INTERFACE>',
        'show vlan brief'
      ]
    };
  }

  return {
    summary: 'Trunk – VLAN Transport Configuration (802.1Q)',

    syntax_required: [
      { key: 'INTERFACE', description: 'Trunk interface (e.g. Gi0/1)' },
      { key: 'NATIVE_VLAN', description: 'Native VLAN ID' },
      { key: 'ALLOWED_VLANS', description: 'Allowed VLAN list (e.g. 10,20,30)' }
    ],

    cisco: `
interface <INTERFACE>
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk native vlan <NATIVE_VLAN>
 switchport trunk allowed vlan <ALLOWED_VLANS>
`,

    verification: [
      'show interfaces trunk',
      'show running-config interface <INTERFACE>'
    ],

    interview_questions: [
      'What is native VLAN?',
      'What happens if native VLAN mismatches?',
      'Difference between access and trunk port?',
      'Why pruning is used?'
    ]
  };
}

module.exports = { trunkCommands };
