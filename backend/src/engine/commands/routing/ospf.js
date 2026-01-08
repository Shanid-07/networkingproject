/**
 * OSPF – Configuration & Troubleshooting Engine
 * CCNA / CCNP / CCIE aligned
 */

function ospfCommands(input, mode) {

  // ===============================
  // CONFIGURATION MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'OSPF – Dynamic Link-State Routing Protocol',

      theory: [
        'OSPF is a link-state routing protocol using SPF algorithm',
        'It uses areas to create hierarchy and scalability',
        'OSPF uses multicast addresses 224.0.0.5 and 224.0.0.6'
      ],

      // 👇 REQUIRED SYNTAX VALUES
      syntax_required: [
        { key: 'PROCESS_ID', description: 'OSPF process ID (locally significant)' },
        { key: 'NETWORK', description: 'Network to advertise in OSPF' },
        { key: 'WILDCARD', description: 'Wildcard mask' },
        { key: 'AREA', description: 'OSPF area ID (example: 0)' }
      ],

      config: {
        cisco: `
router ospf <PROCESS_ID>
 network <NETWORK> <WILDCARD> area <AREA>
        `,

        fortigate_cli: `
config router ospf
 set router-id <ROUTER_ID>
config area
 edit <AREA>
 next
end
config network
 edit 1
  set prefix <NETWORK>/<PREFIX>
  set area <AREA>
 next
end
        `,

        fortigate_gui: [
          'Go to Network → OSPF',
          'Enable OSPF',
          'Set Router ID',
          'Create Area <AREA>',
          'Add Network <NETWORK>/<PREFIX>',
          'Apply changes'
        ]
      },

      verification: [
        'show ip ospf neighbor',
        'show ip route ospf',
        'show ip ospf database'
      ],

      common_mistakes: [
        'Area mismatch',
        'Wildcard mask incorrect',
        'OSPF not enabled on interface',
        'Router ID conflict'
      ],

      interview_questions: [
        'What is SPF algorithm?',
        'Difference between OSPF area 0 and other areas?',
        'What are OSPF neighbor states?',
        'Why is OSPF considered faster than RIP?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'OSPF Troubleshooting – TAC Decision Tree',

      troubleshooting: [
        {
          step: 1,
          question: 'Is OSPF process running?',
          check: 'show ip protocols',
          if_no: 'OSPF not configured or disabled',
          if_yes: 'Proceed to next step'
        },
        {
          step: 2,
          question: 'Are OSPF neighbors forming?',
          check: 'show ip ospf neighbor',
          if_no: 'Check area, timers, authentication',
          if_yes: 'Proceed to next step'
        },
        {
          step: 3,
          question: 'Is route learned via OSPF?',
          check: 'show ip route ospf',
          if_no: 'Check network statement and interface status',
          if_yes: 'Proceed to next step'
        },
        {
          step: 4,
          question: 'Is interface participating in OSPF?',
          check: 'show ip ospf interface',
          if_no: 'OSPF not enabled on interface',
          if_yes: 'Proceed to next step'
        },
        {
          step: 5,
          question: 'Is OSPF blocked by ACL / firewall?',
          check: 'Check ACL / FortiGate policy',
          if_no: 'Allow protocol 89 (OSPF)',
          if_yes: 'OSPF should work'
        }
      ]
    };
  }
}

module.exports = { ospfCommands };
