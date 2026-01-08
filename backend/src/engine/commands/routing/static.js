/**
 * Static Routing – Configuration + Troubleshooting
 * CCNA / CCNP / CCIE aligned
 */

function staticRoutingCommands(input, mode) {

  // ===============================
  // CONFIGURATION MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'Static Routing – Manual route configuration',

      theory: [
        'Static routes are manually configured routes',
        'They have administrative distance of 1 by default',
        'They do not adapt automatically to topology changes'
      ],

      // 👇 REQUIRED VALUES (SYNTAX ENGINE)
      syntax_required: [
        { key: 'DESTINATION_NETWORK', description: 'Destination network (example: 10.10.10.0)' },
        { key: 'SUBNET_MASK', description: 'Subnet mask (example: 255.255.255.0)' },
        { key: 'NEXT_HOP', description: 'Next-hop IP address' }
      ],

      config: {
        cisco: `
ip route <DESTINATION_NETWORK> <SUBNET_MASK> <NEXT_HOP>
        `,

        fortigate_cli: `
config router static
 edit 1
  set dst <DESTINATION_NETWORK>/<PREFIX>
  set gateway <NEXT_HOP>
  set device <OUTGOING_INTERFACE>
 next
end
        `,

        fortigate_gui: [
          'Go to Network → Static Routes',
          'Click Create New',
          'Destination: <DESTINATION_NETWORK>/<PREFIX>',
          'Gateway: <NEXT_HOP>',
          'Interface: <OUTGOING_INTERFACE>',
          'Click OK'
        ]
      },

      verification: [
        'show ip route static',
        'show ip route <DESTINATION_NETWORK>',
        'ping <DESTINATION_NETWORK>',
        'traceroute <DESTINATION_NETWORK>'
      ],

      common_mistakes: [
        'Wrong next-hop IP',
        'Wrong subnet mask',
        'Outgoing interface mismatch',
        'Missing return route on remote router'
      ],

      interview_questions: [
        'What is the administrative distance of static route?',
        'What happens if next-hop becomes unreachable?',
        'Difference between static route and default route?',
        'What is a floating static route?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Static Route Troubleshooting – TAC Decision Tree',

      troubleshooting: [
        {
          step: 1,
          question: 'Is the static route present in routing table?',
          check: 'show ip route static',
          if_no: 'Route is missing → check configuration syntax',
          if_yes: 'Proceed to next step'
        },
        {
          step: 2,
          question: 'Is next-hop reachable?',
          check: 'ping <NEXT_HOP>',
          if_no: 'Layer 2 / ARP / interface issue',
          if_yes: 'Proceed to next step'
        },
        {
          step: 3,
          question: 'Is outgoing interface correct?',
          check: 'show ip route <DESTINATION_NETWORK>',
          if_no: 'Wrong interface selection',
          if_yes: 'Proceed to next step'
        },
        {
          step: 4,
          question: 'Is return route present on remote device?',
          check: 'Check remote routing table',
          if_no: 'Add reverse static route',
          if_yes: 'Proceed to next step'
        },
        {
          step: 5,
          question: 'Is traffic blocked by ACL / Firewall?',
          check: 'show access-lists / FortiGate policy',
          if_no: 'Fix ACL / firewall policy',
          if_yes: 'Static route is correct'
        }
      ]
    };
  }
}

module.exports = { staticRoutingCommands };
