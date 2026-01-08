/**
 * VLAN Configuration & Troubleshooting
 * CCNA / CCNP aligned
 */

function vlanCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'VLAN – Troubleshooting',

      troubleshooting: [
        'Verify VLAN exists in VLAN database',
        'Check port VLAN assignment',
        'Confirm trunk allows the VLAN',
        'Verify VLAN is active (not shutdown)',
        'Check spanning-tree blocking'
      ],

      verification: [
        'show vlan brief',
        'show interfaces trunk',
        'show spanning-tree vlan <VLAN_ID>'
      ]
    };
  }

  return {
    summary: 'VLAN – Layer 2 Segmentation Configuration',

    syntax_required: [
      { key: 'VLAN_ID', description: 'VLAN number (1–4094)' },
      { key: 'VLAN_NAME', description: 'Logical VLAN name' },
      { key: 'INTERFACE', description: 'Access interface (e.g. Fa0/1)' }
    ],

    cisco: `
vlan <VLAN_ID>
 name <VLAN_NAME>

interface <INTERFACE>
 switchport mode access
 switchport access vlan <VLAN_ID>
`,

    verification: [
      'show vlan brief',
      'show running-config interface <INTERFACE>'
    ],

    interview_questions: [
      'Why VLANs are required?',
      'Difference between access and trunk port?',
      'Why VLAN 1 is discouraged?'
    ]
  };
}

module.exports = { vlanCommands };
