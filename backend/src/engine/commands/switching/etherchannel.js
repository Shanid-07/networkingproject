/**
 * EtherChannel – Link Aggregation
 * Combines multiple physical links into one logical link
 */

function etherchannelCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'EtherChannel – Troubleshooting',

      troubleshooting: [
        'Ensure all member ports have same speed and duplex',
        'Verify channel-group mode matches on both sides',
        'Check VLAN and trunk settings are identical',
        'Ensure no PortFast or BPDU Guard on trunk ports'
      ],

      verification: [
        'show etherchannel summary',
        'show run interface port-channel <ID>',
        'show interfaces status'
      ]
    };
  }

  return {
    summary: 'EtherChannel – Link Aggregation Configuration',

    syntax_required: [
      { key: 'INTERFACE_RANGE', description: 'Member interfaces (e.g. Gi0/1-2)' },
      { key: 'CHANNEL_ID', description: 'Port-channel number (e.g. 1)' },
      { key: 'MODE', description: 'active | passive | desirable | auto' }
    ],

    theory: [
      'EtherChannel bundles multiple links for redundancy and bandwidth',
      'LACP is IEEE standard (recommended)',
      'All member ports must have identical configurations'
    ],

    cisco: `
interface range <INTERFACE_RANGE>
 channel-group <CHANNEL_ID> mode <MODE>

interface Port-channel<CHANNEL_ID>
 switchport mode trunk
`,

    verification: [
      'show etherchannel summary'
    ],

    interview_questions: [
      'Difference between LACP and PAgP?',
      'Why EtherChannel may not form?',
      'What happens if one link fails?',
      'Can EtherChannel load-balance per packet?'
    ]
  };
}

module.exports = { etherchannelCommands };
