/**
 * EIGRP – Configuration & Troubleshooting Engine
 * CCNP / CCIE aligned
 */

function eigrpCommands(input, mode) {

  // ===============================
  // CONFIGURATION MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'EIGRP – Advanced Distance Vector Routing Protocol',

      theory: [
        'EIGRP is a Cisco proprietary hybrid routing protocol',
        'Uses DUAL algorithm to ensure loop-free paths',
        'Supports unequal-cost load balancing',
        'Uses multicast address 224.0.0.10'
      ],

      syntax_required: [
        { key: 'AS_NUMBER', description: 'EIGRP Autonomous System number' },
        { key: 'NETWORK', description: 'Network to advertise' },
        { key: 'WILDCARD', description: 'Wildcard mask' }
      ],

      config: {
        cisco: `
router eigrp <AS_NUMBER>
 network <NETWORK> <WILDCARD>
 no auto-summary
        `,

        fortigate_cli: [
          'FortiGate does NOT support EIGRP',
          'Use OSPF or RIP as an alternative'
        ],

        fortigate_gui: [
          'EIGRP is Cisco proprietary',
          'FortiGate supports OSPF, RIP, BGP only'
        ]
      },

      verification: [
        'show ip eigrp neighbors',
        'show ip route eigrp',
        'show ip eigrp topology'
      ],

      common_mistakes: [
        'AS number mismatch',
        'Auto-summary enabled accidentally',
        'K-values mismatch',
        'EIGRP blocked by ACL'
      ],

      interview_questions: [
        'What is DUAL algorithm?',
        'Difference between EIGRP and OSPF?',
        'What are EIGRP K-values?',
        'Why EIGRP converges faster than RIP?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'EIGRP Troubleshooting – TAC Decision Tree',

      troubleshooting: [
        {
          step: 1,
          question: 'Is EIGRP process running?',
          check: 'show ip protocols',
          if_no: 'EIGRP not configured or AS mismatch',
          if_yes: 'Proceed to next step'
        },
        {
          step: 2,
          question: 'Are EIGRP neighbors formed?',
          check: 'show ip eigrp neighbors',
          if_no: 'Check AS number, hello timers, ACL',
          if_yes: 'Proceed to next step'
        },
        {
          step: 3,
          question: 'Are routes learned?',
          check: 'show ip route eigrp',
          if_no: 'Check network statement',
          if_yes: 'Proceed to next step'
        },
        {
          step: 4,
          question: 'Is auto-summary causing issues?',
          check: 'show running-config | section eigrp',
          if_yes: 'Disable auto-summary',
          if_no: 'Proceed to next step'
        },
        {
          step: 5,
          question: 'Are K-values matching?',
          check: 'show ip protocols',
          if_no: 'Fix K-value mismatch',
          if_yes: 'EIGRP should work'
        }
      ]
    };
  }
}

module.exports = { eigrpCommands };
