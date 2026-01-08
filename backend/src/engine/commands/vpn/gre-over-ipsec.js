/**
 * GRE over IPsec – Secure Tunnel Configuration
 * Phase C – Placeholder-based
 * CONFIG + TROUBLESHOOTING
 */

function greOverIpsecCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'GRE over IPsec Troubleshooting – Tunnel Up but No Traffic',

      troubleshooting: [
        'Verify GRE tunnel is up/up',
        'Check IPsec SA is established',
        'Verify transform-set mode is TRANSPORT',
        'Check MTU and TCP MSS clamping',
        'Ensure routing exists over GRE tunnel',
        'Verify NAT exemption for GRE traffic'
      ],

      verification: [
        'show interface tunnel <TUNNEL_ID>',
        'show crypto isakmp sa',
        'show crypto ipsec sa',
        'ping <REMOTE_TUNNEL_IP> source <LOCAL_TUNNEL_IP>'
      ],

      common_mistakes: [
        'Using tunnel mode instead of transport mode',
        'Missing NAT exemption',
        'MTU mismatch causing silent drops',
        'Firewall blocking GRE or ESP'
      ]
    };
  }

  // CONFIG MODE
  return {
    summary: 'GRE over IPsec – Secure Routing Tunnel',

    theory: [
      'GRE handles routing and multicast',
      'IPsec provides encryption and authentication',
      'GRE is encapsulated first, then encrypted by IPsec'
    ],

    syntax_required: [
      { key: 'TUNNEL_ID', description: 'Tunnel interface number (e.g., Tunnel0)' },
      { key: 'TUNNEL_IP', description: 'Tunnel interface IP address' },
      { key: 'TUNNEL_MASK', description: 'Tunnel subnet mask' },
      { key: 'TUNNEL_SOURCE', description: 'Tunnel source interface or IP' },
      { key: 'PEER_PUBLIC_IP', description: 'Remote peer public IP' },
      { key: 'PRE_SHARED_KEY', description: 'ISAKMP pre-shared key' }
    ],

    config: {
      cisco: `
! ===== GRE Tunnel =====
interface Tunnel<TUNNEL_ID>
 ip address <TUNNEL_IP> <TUNNEL_MASK>
 tunnel source <TUNNEL_SOURCE>
 tunnel destination <PEER_PUBLIC_IP>
 tunnel mode gre ip
 tunnel protection ipsec profile GRE-IPSEC-PROFILE
 no shutdown

! ===== ISAKMP Phase 1 =====
crypto isakmp policy 10
 encryption aes
 hash sha
 authentication pre-share
 group 2
 lifetime 86400

crypto isakmp key <PRE_SHARED_KEY> address <PEER_PUBLIC_IP>

! ===== IPsec Phase 2 =====
crypto ipsec transform-set GRE-SET esp-aes esp-sha-hmac
 mode transport

crypto ipsec profile GRE-IPSEC-PROFILE
 set transform-set GRE-SET

! ===== MTU FIX =====
interface Tunnel<TUNNEL_ID>
 ip mtu 1400
 ip tcp adjust-mss 1360
`
    },

    interview_questions: [
      'Why transport mode is required for GRE over IPsec?',
      'Why MTU issues are common in GRE over IPsec?',
      'Why routing protocols fail on plain IPsec?'
    ]
  };
}

module.exports = { greOverIpsecCommands };
