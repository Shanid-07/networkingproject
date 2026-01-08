function ipv6StaticRouteCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'IPv6 Static Route Troubleshooting',
      checklist: [
        'Verify ipv6 unicast-routing is enabled',
        'Check next-hop IPv6 address is reachable',
        'Verify outgoing interface if used',
        'Check route exists in ipv6 routing table',
        'Ensure no IPv6 ACL is blocking traffic',
        'Verify correct prefix length (::/0, /64, etc)'
      ],
      show_commands: [
        'show ipv6 route',
        'show ipv6 interface brief',
        'show ipv6 neighbors'
      ]
    };
  }

  return {
    summary: 'IPv6 Static Route – Configuration',
    explanation: [
      'IPv6 static routes manually define path to a destination network',
      'Next-hop can be IPv6 address or exit interface',
      'Default route in IPv6 uses ::/0',
      'IPv6 routing requires ipv6 unicast-routing enabled'
    ],
    commands: {
      cisco_ios: `
! Enable IPv6 routing
ipv6 unicast-routing

! IPv6 static route using next-hop
ipv6 route 2001:db8:10::/64 2001:db8:1::2

! IPv6 static route using exit interface
ipv6 route 2001:db8:20::/64 GigabitEthernet0/0

! IPv6 default route
ipv6 route ::/0 2001:db8:1::1
      `
    },
    interview_questions: [
      'What is the IPv6 default route?',
      'Difference between IPv4 and IPv6 static routes?',
      'When do you use exit interface vs next-hop?',
      'Why is ipv6 unicast-routing required?'
    ]
  };
}

module.exports = { ipv6StaticRouteCommands };
