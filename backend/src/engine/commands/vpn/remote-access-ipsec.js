/**
 * Remote Access IPsec VPN
 * Phase 5.1 – Placeholder-based Configuration
 * CONFIG ONLY (No forced Q&A)
 */

function remoteAccessIpsecCommands(input, mode) {
  return {
    summary: 'Remote Access IPsec VPN – Configuration',

    theory: [
      'Used for individual users (VPN clients) to securely connect to a corporate network',
      'Clients authenticate using pre-shared keys, usernames/passwords, or certificates',
      'Common in Cisco AnyConnect, FortiClient, and native OS VPN clients'
    ],

    // 🔑 PLACEHOLDERS (UI / future syntax-helper friendly)
    syntax_required: [
      { key: 'ISAKMP_POLICY', description: 'ISAKMP policy number (example: 10)' },
      { key: 'PRE_SHARED_KEY', description: 'Pre-shared key for VPN clients' },
      { key: 'CLIENT_POOL_START', description: 'Start IP of VPN client pool' },
      { key: 'CLIENT_POOL_END', description: 'End IP of VPN client pool' },
      { key: 'OUTSIDE_INTERFACE', description: 'Internet-facing interface' }
    ],

    config: {
      cisco: `
! ===== ISAKMP PHASE 1 =====
crypto isakmp policy <ISAKMP_POLICY>
 encryption aes
 hash sha
 authentication pre-share
 group 2
 lifetime 86400

! ===== CLIENT GROUP =====
crypto isakmp client configuration group RA-VPN
 key <PRE_SHARED_KEY>
 pool RA_POOL

! ===== IP POOL =====
ip local pool RA_POOL <CLIENT_POOL_START> <CLIENT_POOL_END>

! ===== IPSEC PHASE 2 =====
crypto ipsec transform-set RA-SET esp-aes esp-sha-hmac

crypto dynamic-map RA-DYN 10
 set transform-set RA-SET

crypto map RA-MAP 10 ipsec-isakmp dynamic RA-DYN

! ===== APPLY TO INTERFACE =====
interface <OUTSIDE_INTERFACE>
 crypto map RA-MAP
`
    },

    verification: [
      'show crypto isakmp sa',
      'show crypto ipsec sa',
      'show ip local pool'
    ],

    troubleshooting: [
      'Pre-shared key mismatch',
      'Client IP pool exhausted',
      'Crypto map not applied to interface',
      'ISAKMP Phase 1 not completing'
    ],

    interview_questions: [
      'Difference between Site-to-Site and Remote Access IPsec?',
      'What is a dynamic crypto map?',
      'How are IP addresses assigned to VPN clients?',
      'Why is Phase 1 critical before Phase 2?'
    ]
  };
}

module.exports = { remoteAccessIpsecCommands };
