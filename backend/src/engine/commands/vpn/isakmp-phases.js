/**
 * ISAKMP / IKE Phase 1 & Phase 2
 * Concept + configuration reference
 */

function isakmpPhaseCommands() {
  return {
    summary: 'ISAKMP / IKE Phase 1 vs Phase 2',
    explanation: [
      'Phase 1 builds a secure control channel (ISAKMP SA)',
      'Phase 2 negotiates IPsec SAs for actual data encryption',
      'Phase 1 = protect negotiation, Phase 2 = protect traffic'
    ],
    comparison: {
      phase_1: [
        'Authentication (pre-shared key / certificate)',
        'Encryption (AES / 3DES)',
        'Hashing (SHA / MD5)',
        'Diffie-Hellman group',
        'Creates ISAKMP SA'
      ],
      phase_2: [
        'Uses secure channel from Phase 1',
        'Negotiates IPsec transform sets',
        'Defines what traffic is encrypted',
        'Creates IPsec SA'
      ]
    },
    configuration_example: {
      cisco_ios: `
! Phase 1
crypto isakmp policy 10
 encryption aes
 hash sha
 authentication pre-share
 group 2
 lifetime 86400

! Phase 2
crypto ipsec transform-set TS esp-aes esp-sha-hmac
`
    },
    interview_questions: [
      'What happens if Phase 1 fails?',
      'Can Phase 2 come up without Phase 1?',
      'Difference between ISAKMP and IPsec SA?'
    ]
  };
}

module.exports = { isakmpPhaseCommands };
