/**
 * Floating Static Route
 * CCNP / CCIE aligned
 */

function floatingStaticCommands(input, mode) {
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Floating Static Route – Troubleshooting',
      troubleshooting: [
        'Verify administrative distance is higher than primary route',
        'Check primary route is actually installed',
        'Confirm next-hop reachability',
        'Verify interface state',
        'Check routing table preference'
      ],
      verification: [
        'show ip route',
        'show ip route static',
        'show ip route <destination>'
      ]
    };
  }

  return {
    summary: 'Floating Static Route – Backup Routing Configuration',

    syntax_required: [
      { key: 'DESTINATION', description: 'Destination network' },
      { key: 'MASK', description: 'Subnet mask' },
      { key: 'NEXT_HOP', description: 'Backup next-hop IP' },
      { key: 'ADMIN_DISTANCE', description: 'Higher AD than primary route' }
    ],

    cisco: `
! Primary route
ip route <DESTINATION> <MASK> <PRIMARY_NEXT_HOP> 1

! Floating (backup) route
ip route <DESTINATION> <MASK> <NEXT_HOP> <ADMIN_DISTANCE>
`,

    verification: [
      'show ip route',
      'shutdown primary interface and test failover'
    ],

    interview_questions: [
      'What is a floating static route?',
      'Why must AD be higher?',
      'When does a floating route become active?'
    ]
  };
}

module.exports = { floatingStaticCommands };
