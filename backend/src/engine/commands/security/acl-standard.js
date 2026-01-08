function standardAclCommands(input, mode) {
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Standard ACL Troubleshooting',
      checklist: [
        'Standard ACL filters only source IP',
        'Verify ACL is placed close to destination',
        'Check implicit deny at end of ACL',
        'Verify correct wildcard mask'
      ]
    };
  }

  return {
    summary: 'Standard ACL – Configuration',
    explanation: [
      'Standard ACL filters traffic based ONLY on source IP address',
      'Cannot filter by destination, protocol, or port',
      'Best practice: place near destination'
    ],
    commands: [
      'access-list 10 permit 192.168.1.0 0.0.0.255',
      'interface GigabitEthernet0/0',
      ' ip access-group 10 out'
    ],
    interview: [
      'What does a standard ACL filter?',
      'Where should standard ACL be placed?',
      'What is implicit deny?'
    ]
  };
}

module.exports = { standardAclCommands };
