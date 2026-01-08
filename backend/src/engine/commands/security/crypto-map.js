/**
 * Crypto Map – IPsec Policy Binding
 * Phase 5.1 VPN
 * CONFIG + CONCEPT
 */

function cryptoMapCommands(input, mode) {
  return {
    summary: 'Crypto Map – IPsec Policy Binding',

    theory: [
      'Crypto maps bind ISAKMP Phase 1, IPsec Phase 2, peer IP, and interesting traffic ACL.',
      'They are mandatory for policy-based Site-to-Site IPsec VPNs.',
      'Crypto maps must be applied to the outbound (WAN) interface.',
      'Traffic is matched using the crypto ACL before encryption.'
    ],

    // 👇 THIS ENABLES SYNTAX ASKING
    syntax_required: [
      { key: 'CRYPTO_MAP_NAME', description: 'Crypto map name (e.g. VPN-MAP)' },
      { key: 'MAP_SEQUENCE', description: 'Crypto map sequence number (e.g. 10)' },
      { key: 'PEER_PUBLIC_IP', description: 'Remote VPN peer public IP address' },
      { key: 'TRANSFORM_SET', description: 'IPsec transform-set name' },
      { key: 'ACL_NUMBER', description: 'Crypto ACL number or name' },
      { key: 'LOCAL_SUBNET', description: 'Local protected subnet' },
      { key: 'LOCAL_WILDCARD', description: 'Local wildcard mask' },
      { key: 'REMOTE_SUBNET', description: 'Remote protected subnet' },
      { key: 'REMOTE_WILDCARD', description: 'Remote wildcard mask' },
      { key: 'WAN_INTERFACE', description: 'Outbound WAN interface name' }
    ],

    // 👇 NORMALIZER WILL MAP THIS TO config.cisco
    cisco: `
! ===== INTERESTING TRAFFIC =====
access-list <ACL_NUMBER> permit ip <LOCAL_SUBNET> <LOCAL_WILDCARD> <REMOTE_SUBNET> <REMOTE_WILDCARD>

! ===== IPSEC TRANSFORM SET =====
crypto ipsec transform-set <TRANSFORM_SET> esp-aes esp-sha-hmac

! ===== CRYPTO MAP =====
crypto map <CRYPTO_MAP_NAME> <MAP_SEQUENCE> ipsec-isakmp
 set peer <PEER_PUBLIC_IP>
 set transform-set <TRANSFORM_SET>
 match address <ACL_NUMBER>

! ===== APPLY TO INTERFACE =====
interface <WAN_INTERFACE>
 crypto map <CRYPTO_MAP_NAME>
`,

    verification: [
      'show crypto isakmp sa',
      'show crypto ipsec sa',
      'show crypto map',
      'show access-lists <ACL_NUMBER>'
    ],

    common_mistakes: [
      'Crypto map not applied to the interface',
      'Wrong ACL subnet or wildcard mask',
      'NAT not exempted for VPN traffic',
      'Transform-set mismatch between peers',
      'Peer IP mismatch'
    ],

    interview_questions: [
      'What is the role of a crypto map?',
      'Why is crypto ACL called interesting traffic?',
      'What happens if crypto map is not applied to interface?',
      'Difference between policy-based and route-based VPNs?',
      'Why NAT exemption is required for IPsec?'
    ]
  };
}

module.exports = { cryptoMapCommands };
