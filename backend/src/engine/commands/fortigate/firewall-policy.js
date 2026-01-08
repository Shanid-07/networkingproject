/**
 * FortiGate Firewall Policy Engine
 * Enterprise-grade explanation
 */

function fortiFirewallPolicyCommands(input, mode) {

  // ===============================
  // CONCEPT MODE
  // ===============================
  if (mode === 'CONCEPT') {
    return {
      summary: 'FortiGate Firewall Policy – Traffic Control Engine',
      explanation: [
        'FortiGate does NOT use ACLs like Cisco',
        'All traffic is controlled using Firewall Policies',
        'Policies are stateful by default',
        'NAT, Security Profiles, and Routing are tied to the policy',
        'Traffic is matched TOP to BOTTOM'
      ],
      comparison: {
        cisco: 'ACL applied on interface (in/out)',
        fortigate: 'Firewall Policy between source and destination zones'
      },
      commonMistakes: [
        'No matching policy → traffic dropped',
        'Wrong interface direction',
        'NAT disabled when required',
        'Policy order incorrect'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'FortiGate Firewall Policy Troubleshooting',
      checklist: [
        'Check source interface',
        'Check destination interface',
        'Verify source address object',
        'Verify destination address object',
        'Verify service (port/protocol)',
        'Check policy order (top-down)',
        'Check NAT enabled/disabled',
        'Check security profiles'
      ],
      debugCommands: [
        'diagnose debug flow filter addr <ip>',
        'diagnose debug flow show function-name enable',
        'diagnose debug enable'
      ]
    };
  }

  return { summary: 'Invalid mode for FortiGate Firewall Policy' };
}

module.exports = { fortiFirewallPolicyCommands };
