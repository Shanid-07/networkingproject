function fortiFirewallVsCiscoAclCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'Why traffic works on Cisco ACL but fails on FortiGate Firewall Policy',
      checklist: [
        'Cisco ACL is stateless; FortiGate firewall is stateful',
        'FortiGate requires an explicit firewall policy (implicit deny at bottom)',
        'NAT must be enabled inside FortiGate policy (set nat enable)',
        'Correct incoming and outgoing interfaces must be selected',
        'Security profiles (AV, Web Filter) may be blocking traffic',
        'Policy order matters (top-down evaluation)',
        'Session table may need clearing (diagnose sys session clear)'
      ]
    };
  }

  // CONCEPT MODE
  return {
    summary: 'FortiGate Firewall Policy vs Cisco ACL',
    cisco: [
      'ACL is applied to an interface (in/out)',
      'ACL only filters packets (stateless)',
      'Routing decision happens before ACL',
      'NAT and ACL are separate features'
    ],
    fortigate: [
      'Firewall policy combines ACL + NAT + Inspection',
      'Policy is stateful (session-based)',
      'Interface-based policy (srcintf → dstintf)',
      'Implicit deny if no policy matches'
    ],
    commonMistakes: [
      'Assuming ACL logic works the same on FortiGate',
      'Forgetting to enable NAT in firewall policy',
      'Wrong interface direction selected',
      'Policy exists but is below a deny rule',
      'Security profile blocking traffic silently'
    ],
    interviewQuestions: [
      'Why does traffic work on Cisco but not on FortiGate?',
      'Difference between stateless ACL and stateful firewall?',
      'What is FortiGate implicit deny?',
      'Where is NAT configured in FortiGate?'
    ]
  };
}

module.exports = { fortiFirewallVsCiscoAclCommands };
