/**
 * IPv6 ACL Engine
 * CCNP / CCIE aligned
 */

function ipv6AclCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'IPv6 ACL Troubleshooting',
      checklist: [
        'Verify ipv6 unicast-routing is enabled',
        'Check ACL applied inbound or outbound correctly',
        'Verify correct interface',
        'Confirm permit/deny order (implicit deny at end)',
        'Check protocol (tcp/udp/icmpv6)',
        'Verify prefix length (::/64 vs ::/128)',
        'Use: show ipv6 access-list',
        'Use: show ipv6 interface'
      ]
    };
  }

  return {
    summary: 'IPv6 ACL – Configuration',
    explanation: [
      'IPv6 ACLs are always named',
      'Applied directly on interface',
      'No numbered ACLs in IPv6',
      'Implicit deny exists at the end'
    ],
    commands: {
      cisco_ios: `
ipv6 access-list IPV6_FILTER
 permit tcp 2001:db8:1::/64 any eq 80
 permit icmp any any
 deny ipv6 any any

interface GigabitEthernet0/0
 ipv6 traffic-filter IPV6_FILTER in
`,
      verification: `
show ipv6 access-list
show ipv6 interface GigabitEthernet0/0
`
    },
    interview_questions: [
      'Why does IPv6 not support numbered ACLs?',
      'Where are IPv6 ACLs applied?',
      'What is the default behavior at the end of IPv6 ACL?',
      'Difference between IPv4 ACL and IPv6 ACL?',
      'Why is ICMPv6 important to permit?'
    ]
  };
}

module.exports = { ipv6AclCommands };
