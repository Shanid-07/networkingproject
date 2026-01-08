/**
 * Routing Decision Tree
 * TAC-style deterministic troubleshooting
 * Covers: Static, OSPF, BGP
 */

module.exports = function routingDecisionTree(intent) {

  switch (intent.topic) {

    // ===============================
    // STATIC ROUTE
    // ===============================
    case 'STATIC':
    case 'FLOATING_STATIC':
      return {
        decision: 'STATIC_ROUTE_TROUBLESHOOTING',
        flow: [
          {
            check: 'Is the route present in routing table?',
            command: 'show ip route',
            if_no: 'Route not installed → check syntax / AD'
          },
          {
            check: 'Is next-hop reachable?',
            command: 'ping <NEXT_HOP>',
            if_no: 'Check interface status / ARP'
          },
          {
            check: 'Is outgoing interface up?',
            command: 'show ip interface brief',
            if_no: 'Bring interface up'
          },
          {
            check: 'Is return route present?',
            command: 'show ip route <SOURCE>',
            if_no: 'Add reverse route'
          }
        ]
      };

    // ===============================
    // OSPF
    // ===============================
    case 'OSPF':
      return {
        decision: 'OSPF_TROUBLESHOOTING',
        flow: [
          {
            check: 'Is OSPF process running?',
            command: 'show ip ospf',
            if_no: 'OSPF not enabled'
          },
          {
            check: 'Are neighbors formed?',
            command: 'show ip ospf neighbor',
            if_no: 'Check hello/dead timers'
          },
          {
            check: 'Area mismatch?',
            command: 'show run | section router ospf',
            if_no: 'Fix area ID'
          },
          {
            check: 'Network statement correct?',
            command: 'show ip protocols',
            if_no: 'Fix wildcard mask'
          },
          {
            check: 'Passive interface blocking?',
            command: 'show ip ospf interface',
            if_no: 'Remove passive-interface'
          }
        ]
      };

    // ===============================
    // BGP
    // ===============================
    case 'BGP':
      return {
        decision: 'BGP_TROUBLESHOOTING',
        flow: [
          {
            check: 'Is BGP process running?',
            command: 'show ip bgp summary',
            if_no: 'BGP not started'
          },
          {
            check: 'Is neighbor in Established state?',
            command: 'show ip bgp neighbors',
            if_no: 'Check remote-as / IP reachability'
          },
          {
            check: 'Is TCP 179 reachable?',
            command: 'telnet <NEIGHBOR_IP> 179',
            if_no: 'Firewall / ACL blocking'
          },
          {
            check: 'Are routes being advertised?',
            command: 'show ip bgp',
            if_no: 'Check network statement / redistribution'
          },
          {
            check: 'Inbound policy blocking routes?',
            command: 'show run | section route-map',
            if_no: 'Fix route-map / prefix-list'
          }
        ]
      };

    // ===============================
    // DEFAULT
    // ===============================
    default:
      return {
        decision: 'ROUTING_GENERIC_TROUBLESHOOTING',
        flow: [
          'Check routing table',
          'Check interface status',
          'Check logs'
        ]
      };
  }
};
