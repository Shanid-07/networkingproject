/**
 * OSPFv3 Command Engine
 * CCNP / CCIE aligned
 * IPv6 Dynamic Routing
 */

function ospfv3Commands(input, mode) {

  // ===============================
  // CONFIG MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'OSPFv3 – IPv6 Dynamic Routing Configuration',
      explanation: [
        'OSPFv3 is the IPv6 version of OSPF',
        'Runs per-interface, not per-network',
        'Uses IPv6 link-local addresses for neighbors',
        'Requires IPv6 routing to be enabled'
      ],
      commands: {
        cisco_ios: `
! Enable IPv6 routing
ipv6 unicast-routing

! Create OSPFv3 process
ipv6 router ospf 1
 router-id 1.1.1.1

! Enable OSPFv3 on interface
interface GigabitEthernet0/0
 ipv6 ospf 1 area 0

! Optional: passive interface
ipv6 router ospf 1
 passive-interface GigabitEthernet0/1
`
      },
      interview_questions: [
        'Difference between OSPFv2 and OSPFv3?',
        'Why does OSPFv3 use interface-based configuration?',
        'What address type does OSPFv3 use for neighbors?',
        'Is a router-id required in OSPFv3?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'OSPFv3 Troubleshooting',
      checklist: [
        'Verify ipv6 unicast-routing is enabled',
        'Check OSPFv3 enabled on interfaces',
        'Confirm router-id is configured',
        'Verify interface is not passive',
        'Check IPv6 adjacency using show ospfv3 neighbor',
        'Confirm matching area IDs'
      ],
      verification_commands: [
        'show ipv6 ospf neighbor',
        'show ipv6 ospf interface',
        'show ipv6 route ospf'
      ]
    };
  }

  // ===============================
  // FALLBACK
  // ===============================
  return {
    summary: 'Invalid OSPFv3 operation mode'
  };
}

module.exports = { ospfv3Commands };
