function extendedAclCommands(input, mode) {
  return {
    summary: 'Extended ACL – Configuration',
    explanation: [
      'Extended ACL filters by source, destination, protocol, and port',
      'Provides granular traffic control',
      'Best practice: place close to source'
    ],
    commands: [
      'access-list 100 permit tcp 10.1.1.0 0.0.0.255 any eq 80',
      'interface GigabitEthernet0/0',
      ' ip access-group 100 in'
    ],
    interview: [
      'Difference between standard and extended ACL?',
      'Why extended ACL placed near source?'
    ]
  };
}

module.exports = { extendedAclCommands };
