/**
 * Route Redistribution – Configuration & Troubleshooting
 * CCNP / CCIE aligned
 */

function redistributionCommands(input, mode) {

  // ===============================
  // CONFIGURATION MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'Route Redistribution – Sharing routes between routing protocols',

      theory: [
        'Redistribution allows routes learned from one protocol to be injected into another',
        'Metric must be defined when redistributing into protocols like OSPF and EIGRP',
        'Improper redistribution can cause routing loops',
        'Route filtering is strongly recommended'
      ],

      syntax_required: [
        { key: 'SOURCE_PROTOCOL', description: 'Protocol being redistributed (static, ospf, eigrp, bgp)' },
        { key: 'DEST_PROTOCOL', description: 'Protocol receiving redistributed routes' },
        { key: 'PROCESS_ID', description: 'Routing process ID' },
        { key: 'METRIC', description: 'Metric for redistributed routes' }
      ],

      config: {
        cisco: `
! Example: Redistribute STATIC into OSPF
router ospf <PROCESS_ID>
 redistribute static subnets metric <METRIC>

! Example: Redistribute OSPF into EIGRP
router eigrp <PROCESS_ID>
 redistribute ospf <PROCESS_ID> metric <METRIC> <METRIC> <METRIC> <METRIC> <METRIC>
        `,

        fortigate_cli: `
config router ospf
 set router-id <ROUTER_ID>
 config redistribute
  edit 1
   set protocol static
   set status enable
  next
 end
end
        `,

        fortigate_gui: [
          'Network → OSPF',
          'Edit OSPF configuration',
          'Enable Redistribution',
          'Select source protocol',
          'Apply metric'
        ]
      },

      verification: [
        'show ip route',
        'show ip ospf database',
        'show ip protocols'
      ],

      common_mistakes: [
        'Metric not defined',
        'Subnets keyword missing',
        'Redistributing both ways (loop)',
        'No route filtering'
      ],

      interview_questions: [
        'Why is metric mandatory during redistribution?',
        'What is mutual redistribution?',
        'How do route tags prevent loops?',
        'Difference between E1 and E2 routes in OSPF?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Route Redistribution Troubleshooting – TAC Flow',

      troubleshooting: [
        {
          step: 1,
          question: 'Are source routes present?',
          check: 'show ip route',
          if_no: 'Source protocol not learning routes',
          if_yes: 'Proceed to next step'
        },
        {
          step: 2,
          question: 'Is redistribution configured?',
          check: 'show running-config | section redistribute',
          if_no: 'Add redistribute command',
          if_yes: 'Proceed to next step'
        },
        {
          step: 3,
          question: 'Is metric defined?',
          check: 'show ip protocols',
          if_no: 'Add metric to redistribute command',
          if_yes: 'Proceed to next step'
        },
        {
          step: 4,
          question: 'Are routes visible in destination protocol?',
          check: 'show ip route',
          if_no: 'Check route filtering or subnets keyword',
          if_yes: 'Proceed to next step'
        },
        {
          step: 5,
          question: 'Is routing loop occurring?',
          check: 'show ip route | count',
          if_yes: 'Use route-tags or filtering',
          if_no: 'Redistribution is healthy'
        }
      ]
    };
  }
}

module.exports = { redistributionCommands };
