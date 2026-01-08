/**
 * Phase D – Security Decision Tree
 * Covers:
 * - ACL (Standard / Extended / Named)
 * - Zone-Based Firewall (ZBF)
 * - Site-to-Site IPsec
 * - Remote Access IPsec
 * TAC / CCNP / CCIE aligned
 */

module.exports = function securityDecisionTree(intent) {

  switch (intent.topic) {

    // ===== ACL TROUBLESHOOTING =====
    case 'ACL':
    case 'ACL_STANDARD':
    case 'ACL_EXTENDED':
    case 'ACL_NAMED':
      return {
        decision: 'ACL_NOT_WORKING',
        steps: [
          'Verify ACL is applied to the correct interface',
          'Check ACL direction (inbound vs outbound)',
          'Confirm ACL sequence order (top-down processing)',
          'Verify source/destination IP and wildcard masks',
          'Check implicit deny at the end of ACL',
          'Verify traffic hits ACL using counters',
          'Confirm return traffic is permitted'
        ]
      };

    // ===== ZONE-BASED FIREWALL =====
    case 'ZONE_BASED_FIREWALL':
      return {
        decision: 'ZBF_NOT_WORKING',
        steps: [
          'Verify interfaces are assigned to correct zones',
          'Check zone-pair direction (source → destination)',
          'Verify policy-map is applied to zone-pair',
          'Check class-map match conditions',
          'Confirm inspect vs pass vs drop action',
          'Ensure self-zone traffic is allowed if required',
          'Check session table for stateful inspection'
        ]
      };

    // ===== SITE-TO-SITE IPSEC =====
    case 'IPSEC_SITE_TO_SITE':
      return {
        decision: 'SITE_TO_SITE_IPSEC_NOT_WORKING',
        steps: [
          'Verify peer IP reachability (ping / routing)',
          'Check ISAKMP Phase 1 policy mismatch',
          'Verify pre-shared key matches on both peers',
          'Check IPsec Phase 2 transform-set mismatch',
          'Verify crypto ACL (interesting traffic) symmetry',
          'Ensure NAT exemption is configured',
          'Check crypto map is applied to correct interface'
        ]
      };

    // ===== REMOTE ACCESS IPSEC =====
    case 'REMOTE_ACCESS_IPSEC':
      return {
        decision: 'REMOTE_ACCESS_IPSEC_NOT_WORKING',
        steps: [
          'Verify client authentication (username / PSK / cert)',
          'Check ISAKMP policy compatibility',
          'Verify client IP pool assignment',
          'Ensure split-tunnel ACL is correct',
          'Verify crypto map or dynamic map association',
          'Check firewall rules permitting VPN traffic',
          'Confirm routing back to VPN client subnet'
        ]
      };

    // ===== GENERIC VPN =====
    case 'VPN':
      return {
        decision: 'VPN_GENERIC_ISSUE',
        steps: [
          'Check tunnel establishment status',
          'Verify encryption and hashing algorithms',
          'Confirm peer reachability',
          'Verify NAT traversal settings',
          'Check logs for negotiation failures',
          'Ensure correct routing for encrypted traffic'
        ]
      };

    // ===== DEFAULT SECURITY =====
    default:
      return {
        decision: 'SECURITY_GENERIC_CHECKS',
        steps: [
          'Verify interface status',
          'Check routing and reachability',
          'Verify ACL or firewall policy',
          'Check logs and counters'
        ]
      };
  }
};
