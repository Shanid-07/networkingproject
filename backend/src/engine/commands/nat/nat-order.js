/**
 * NAT Order of Operation
 * Concept Only – No Configuration
 */

function natOrderCommands() {
  return {
    summary: 'NAT Order of Operation (Pre-NAT vs Post-NAT)',

    theory: [
      'NAT order defines WHEN translation happens during packet processing',
      'Routing, ACLs, VPNs, and policies depend on NAT order',
      'Misunderstanding NAT order causes silent traffic drops'
    ],

    packet_flow: [
      '1️⃣ Packet enters interface',
      '2️⃣ Ingress ACL check (PRE-NAT)',
      '3️⃣ Routing table lookup (PRE-NAT destination)',
      '4️⃣ NAT translation decision',
      '5️⃣ NAT applied (SNAT/DNAT)',
      '6️⃣ Egress ACL check (POST-NAT)',
      '7️⃣ Packet forwarded'
    ],

    cisco: [
      'Routing decisions use PRE-NAT destination',
      'Crypto ACLs match PRE-NAT addresses',
      'ACLs on interfaces are checked PRE-NAT',
      'NAT exemption is evaluated before translation'
    ],

    fortigate: [
      'VIP (DNAT) is evaluated FIRST',
      'Firewall policy matching uses POST-DNAT destination',
      'SNAT is applied AFTER policy match',
      'Session table controls return traffic'
    ],

    common_mistakes: [
      'Writing ACLs with post-NAT IPs on Cisco',
      'Expecting routing to use post-NAT address',
      'Placing NAT exemption incorrectly',
      'Misordering FortiGate policies'
    ],

    interview_questions: [
      'Does routing happen before or after NAT?',
      'Why does VPN fail due to NAT?',
      'Why does FortiGate policy match differ from Cisco ACL?',
      'What is NAT exemption and when is it used?'
    ]
  };
}

module.exports = { natOrderCommands };
