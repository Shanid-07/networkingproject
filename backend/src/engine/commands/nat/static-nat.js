/**
 * Static NAT – One-to-One Address Translation
 * Enterprise Placeholder-Based Engine
 */

function staticNatCommands(input, mode) {
  return {
    summary: 'Static NAT – One-to-One Address Translation',

    theory: [
      'Static NAT creates a permanent one-to-one mapping between private and public IPs',
      'Typically used for servers that must be reachable from the Internet',
      'Mapping is always present, even if traffic is not flowing'
    ],

    syntax_required: [
      { key: 'INSIDE_LOCAL_IP', description: 'Private IP address of internal host' },
      { key: 'INSIDE_GLOBAL_IP', description: 'Public IP address mapped to internal host' },
      { key: 'INSIDE_INTERFACE', description: 'LAN-facing interface' },
      { key: 'OUTSIDE_INTERFACE', description: 'Internet-facing interface' }
    ],

    cisco: `
interface <INSIDE_INTERFACE>
 ip nat inside

interface <OUTSIDE_INTERFACE>
 ip nat outside

ip nat inside source static <INSIDE_LOCAL_IP> <INSIDE_GLOBAL_IP>
`,

    fortigate_cli: `
config firewall vip
 edit "STATIC_NAT_SERVER"
  set extip <INSIDE_GLOBAL_IP>
  set mappedip <INSIDE_LOCAL_IP>
  set extintf "<OUTSIDE_INTERFACE>"
 next
end
`,

    fortigate_gui: [
      'Policy & Objects → Virtual IPs',
      'Create New → Virtual IP',
      'External IP = <INSIDE_GLOBAL_IP>',
      'Mapped IP = <INSIDE_LOCAL_IP>',
      'Interface = <OUTSIDE_INTERFACE>',
      'Create firewall policy allowing traffic to VIP'
    ],

    verification: [
      'show ip nat translations',
      'ping <INSIDE_GLOBAL_IP> from outside',
      'debug ip nat (Cisco)',
      'diagnose firewall iprope lookup (FortiGate)'
    ],

    troubleshooting: [
      'Inside/Outside interfaces reversed',
      'Firewall policy missing (FortiGate)',
      'Return route missing on internal host',
      'ARP not resolving public IP',
      'ISP blocking inbound traffic'
    ],

    common_mistakes: [
      'Forgetting firewall policy on FortiGate',
      'Using PAT instead of Static NAT',
      'Wrong interface direction',
      'Testing from same subnet (NAT loopback issue)'
    ],

    interview_questions: [
      'Difference between Static NAT and PAT?',
      'Why Static NAT is used for servers?',
      'Does Static NAT require traffic to be initiated?'
    ]
  };
}

module.exports = { staticNatCommands };
