function aclPlacementCommands() {
  return {
    summary: 'ACL Placement Logic',
    explanation: [
      'Standard ACL → place close to destination',
      'Extended ACL → place close to source',
      'Inbound ACL filters traffic before routing',
      'Outbound ACL filters traffic after routing'
    ],
    interview: [
      'Inbound vs outbound ACL?',
      'What happens if ACL is placed incorrectly?'
    ]
  };
}

module.exports = { aclPlacementCommands };
