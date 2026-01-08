function namedAclCommands(input, mode) {
  return {
    summary: 'Named ACL – Configuration',
    explanation: [
      'Named ACLs are more readable and flexible',
      'Can be standard or extended',
      'Supports sequence numbers'
    ],
    commands: [
      'ip access-list extended WEB-FILTER',
      ' permit tcp 10.1.1.0 0.0.0.255 any eq 443'
    ],
    interview: [
      'Why use named ACL?',
      'Advantage over numbered ACL?'
    ]
  };
}

module.exports = { namedAclCommands };
