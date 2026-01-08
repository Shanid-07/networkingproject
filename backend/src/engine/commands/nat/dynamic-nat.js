/**
 * Dynamic NAT – Many-to-Many Address Translation
 * Enterprise Placeholder-Based Engine
 */

function dynamicNatCommands(input, mode) {
  return {
    summary: 'Dynamic NAT – IP Pool Based Translation',

    theory: [
      'Dynamic NAT translates private IPs to public IPs from a pool',
      'Mapping is temporary and created only when traffic flows',
      'Used when limited public IPs are available'
    ],

    syntax_required: [
      { key: 'INSIDE_INTERFACE', description: 'LAN-facing interface' },
      { key: 'OUTSIDE_INTERFACE', description: 'Internet-facing interface' },
      { key: 'INSIDE_SUBNET', description: 'Private subnet to be translated' },
      { key: 'WILDCARD_MASK', description: 'Wildcard mask for private subnet' },
      { key: 'POOL_NAME', description: 'NAT pool name' },
      { key: 'PUBLIC_START_IP', description: 'Start of public IP pool' },
      { key: 'PUBLIC_END_IP', description: 'End of public IP pool' },
      { key: 'NETMASK', description: 'Public IP pool netmask' }
    ],

    cisco: `
interface <INSIDE_INTERFACE>
 ip nat inside

interface <OUTSIDE_INTERFACE>
 ip nat outside

access-list 10 permit <INSIDE_SUBNET> <WILDCARD_MASK>

ip nat pool <POOL_NAME> <PUBLIC_START_IP> <PUBLIC_END_IP> netmask <NETMASK>

ip nat inside source list 10 pool <POOL_NAME>
`,

    fortigate_cli: `
config firewall ippool
 edit "<POOL_NAME>"
  set startip <PUBLIC_START_IP>
  set endip <PUBLIC_END_IP>
 next
end

config firewall policy
 edit 1
  set srcintf "<INSIDE_INTERFACE>"
  set dstintf "<OUTSIDE_INTERFACE>"
  set srcaddr "<INSIDE_SUBNET>"
  set dstaddr "all"
  set action accept
  set nat enable
  set ippool enable
  set poolname "<POOL_NAME>"
 next
end
`,

    fortigate_gui: [
      'Policy & Objects → IP Pools',
      'Create New → IP Pool',
      'Set Start IP = <PUBLIC_START_IP>',
      'Set End IP = <PUBLIC_END_IP>',
      'Policy & Objects → Firewall Policy',
      'Enable NAT and select IP Pool'
    ],

    verification: [
      'show ip nat translations',
      'show ip nat statistics',
      'diagnose firewall ippool list',
      'diagnose sniffer packet any "nat" 4'
    ],

    troubleshooting: [
      'IP pool exhausted',
      'ACL not matching traffic',
      'NAT not enabled in policy (FortiGate)',
      'Wrong interface direction',
      'Return route missing'
    ],

    common_mistakes: [
      'Using Dynamic NAT instead of PAT',
      'Incorrect wildcard mask',
      'Forgetting to enable ippool in policy',
      'Overlapping public IP pool'
    ],

    interview_questions: [
      'Difference between Static NAT and Dynamic NAT?',
      'What happens when IP pool is exhausted?',
      'Why Dynamic NAT is rarely used today?'
    ]
  };
}

module.exports = { dynamicNatCommands };
