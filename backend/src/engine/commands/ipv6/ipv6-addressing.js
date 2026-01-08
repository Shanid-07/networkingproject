function ipv6AddressingCommands(input, mode) {
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'IPv6 Addressing Troubleshooting',
      checklist: [
        'Verify ipv6 unicast-routing is enabled',
        'Check interface has IPv6 address assigned',
        'Confirm link-local address exists',
        'Verify correct prefix length',
        'Check neighbor discovery (ND)',
        'Ensure no IPv6 ACL is blocking traffic'
      ]
    };
  }

  return {
    summary: 'IPv6 Addressing – Configuration',
    explanation: [
      'IPv6 uses 128-bit addresses',
      'Link-local addresses start with FE80::/10',
      'Global unicast addresses typically start with 2000::/3',
      'EUI-64 automatically generates interface ID from MAC address'
    ],
    commands: {
      cisco_ios: `
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:1:1::1/64
 ipv6 address fe80::1 link-local
 no shutdown

! Using EUI-64
interface GigabitEthernet0/1
 ipv6 address 2001:db8:2:1::/64 eui-64
 no shutdown
      `
    },
    interview_questions: [
      'What is the difference between link-local and global IPv6 address?',
      'Why is ipv6 unicast-routing required?',
      'What is EUI-64?',
      'Can IPv6 work without global address?'
    ]
  };
}

module.exports = { ipv6AddressingCommands };
