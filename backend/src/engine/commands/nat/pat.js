/**
 * PAT (NAT Overload) – Many-to-One Translation
 * Enterprise Placeholder-Based Engine
 */

function patCommands(input, mode) {
  return {
    summary: 'PAT (NAT Overload) – Many-to-One Address Translation',

    theory: [
      'PAT allows multiple private IPs to share a single public IP',
      'Translation is done using TCP/UDP port numbers',
      'Most commonly used NAT type in enterprises'
    ],

    syntax_required: [
      { key: 'INSIDE_INTERFACE', description: 'LAN-facing interface' },
      { key: 'OUTSIDE_INTERFACE', description: 'Internet-facing interface' },
      { key: 'INSIDE_SUBNET', description: 'Private subnet to be translated' },
      { key: 'WILDCARD_MASK', description: 'Wildcard mask for private subnet' },
      { key: 'PUBLIC_INTERFACE_IP', description: 'Public IP of outside interface' }
    ],

    cisco: `
interface <INSIDE_INTERFACE>
 ip nat inside

interface <OUTSIDE_INTERFACE>
 ip nat outside

access-list 1 permit <INSIDE_SUBNET> <WILDCARD_MASK>

ip nat inside source list 1 interface <OUTSIDE_INTERFACE> overload
`,

    fortigate_cli: `
config firewall policy
 edit 1
  set srcintf "<INSIDE_INTERFACE>"
  set dstintf "<OUTSIDE_INTERFACE>"
  set srcaddr "<INSIDE_SUBNET>"
  set dstaddr "all"
  set action accept
  set nat enable
 next
end
`,

    fortigate_gui: [
      'Policy & Objects → Firewall Policy',
      'Create New Policy',
      'Source Interface = <INSIDE_INTERFACE>',
      'Destination Interface = <OUTSIDE_INTERFACE>',
      'Enable NAT (Use Outgoing Interface Address)'
    ],

    verification: [
      'show ip nat translations',
      'show ip nat statistics',
      'diagnose sniffer packet any "nat" 4',
      'get system session list'
    ],

    troubleshooting: [
      'NAT not enabled on policy',
      'Wrong interface direction',
      'ACL not matching traffic',
      'Return traffic blocked',
      'Session table full'
    ],

    common_mistakes: [
      'Using Dynamic NAT instead of PAT',
      'Forgetting overload keyword',
      'Applying NAT on wrong interface',
      'Expecting inbound access with PAT'
    ],

    interview_questions: [
      'Why PAT is preferred over Dynamic NAT?',
      'How does PAT differentiate sessions?',
      'Why PAT breaks some protocols?',
      'Difference between SNAT and DNAT?'
    ]
  };
}

module.exports = { patCommands };
