/**
 * Site-to-Site IPsec – Configuration Engine
 * CCNP / CCIE aligned
 */

function siteToSiteIpsecCommands() {
  return {
    summary: 'Site-to-Site IPsec VPN – Configuration',

    syntax_required: [
      { key: 'PRE_SHARED_KEY', description: 'ISAKMP pre-shared key' },
      { key: 'PEER_PUBLIC_IP', description: 'Remote peer public IP' },
      { key: 'LOCAL_SUBNET', description: 'Local LAN subnet' },
      { key: 'LOCAL_WILDCARD', description: 'Local wildcard mask' },
      { key: 'REMOTE_SUBNET', description: 'Remote LAN subnet' },
      { key: 'REMOTE_WILDCARD', description: 'Remote wildcard mask' },
      { key: 'OUTSIDE_INTERFACE', description: 'Internet-facing interface' }
    ],

    cisco: `
! ===== PHASE 1 =====
crypto isakmp policy 10
 encryption aes
 hash sha
 authentication pre-share
 group 2

crypto isakmp key <PRE_SHARED_KEY> address <PEER_PUBLIC_IP>

! ===== PHASE 2 =====
crypto ipsec transform-set TS esp-aes esp-sha-hmac

crypto map VPN-MAP 10 ipsec-isakmp
 set peer <PEER_PUBLIC_IP>
 set transform-set TS
 match address VPN-ACL

interface <OUTSIDE_INTERFACE>
 crypto map VPN-MAP

access-list VPN-ACL permit ip <LOCAL_SUBNET> <LOCAL_WILDCARD> <REMOTE_SUBNET> <REMOTE_WILDCARD>
    `,

    interview_questions: [
      'Difference between ISAKMP Phase 1 and Phase 2?',
      'Why crypto ACL is critical?',
      'What happens if proxy IDs mismatch?',
      'Tunnel mode vs transport mode?'
    ]
  };
}

/* ✅ THIS EXPORT IS MANDATORY */
module.exports = { siteToSiteIpsecCommands };
