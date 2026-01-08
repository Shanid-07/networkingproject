/**
 * Central Dispatcher
 * CCNP / CCIE aligned
 * Deterministic command routing
 */

const { normalizeResponse } = require('./normalizer');

// ===============================
// WAN
// ===============================
const { greIpsecCommands } = require('./commands/wan/gre-ipsec');
const { greCommands } = require('./commands/wan/gre');
const { hdlcCommands } = require('./commands/wan/hdlc');
const { pppCommands } = require('./commands/wan/ppp');

// ===============================
// NAT
// ===============================
const { natOrderCommands } = require('./commands/nat/nat-order');
const { staticNatCommands } = require('./commands/nat/static-nat');
const { dynamicNatCommands } = require('./commands/nat/dynamic-nat');
const { patCommands } = require('./commands/nat/pat');

//=======================
//FORTIGATE NAT
//======================
const { fortiFirewallPolicyCommands } = require('./commands/fortigate/firewall-policy');
const { fortiStaticNat } = require('./commands/fortigate/static-nat');
const { fortiDynamicNatCommands } = require('./commands/fortigate/dynamic-nat')
const { fortiPatCommands } = require('./commands/fortigate/forti-pat');
const { fortiNatOrderCommands } = require('./commands/fortigate/forti-nat-order');
const { fortiTrafficFlowCommands } = require('./commands/fortigate/traffic-flow');

// ===============================
// COMPARISON
// ===============================
const { ciscoVsFortiPacketFlow } = require('./commands/comparison/cisco-vs-forti-packet-flow');
const { fortiFirewallVsCiscoAclCommands } = require('./commands/comparison/forti-firewall-vs-cisco-acl');

//===============================
// IPv6 (NEW)
// ===============================
const { ipv6AddressingCommands } = require('./commands/ipv6/ipv6-addressing');
const { ipv6StaticRouteCommands } = require('./commands/ipv6/ipv6-static-route');
const { ospfv3Commands } = require('./commands/ipv6/ospfv3');
const { ipv6AclCommands } = require('./commands/ipv6/ipv6-acl');

// ===============================
// ROUTING
// ===============================
const { floatingStaticCommands } = require('./commands/routing/floating-static');
const { bgpCommands } = require('./commands/routing/bgp');
const { ospfCommands } = require('./commands/routing/ospf');
const { eigrpCommands } = require('./commands/routing/eigrp');
const { ripCommands } = require('./commands/routing/rip');
const { staticRoutingCommands } = require('./commands/routing/static');
const { redistributionCommands } = require('./commands/routing/redistribution');
const { defaultRouteCommands } = require('./commands/routing/defaultRoute');
const { adminDistanceCommands } = require('./commands/routing/adminDistance');

// ===============================
// SWITCHING
// ===============================
const { vlanCommands } = require('./commands/switching/vlan');
const { trunkCommands } = require('./commands/switching/trunk');
const { dtpCommands } = require('./commands/switching/dtp');
const { stpCommands } = require('./commands/switching/stp');
const { etherchannelCommands } = require('./commands/switching/etherchannel');
const { sviCommands } = require('./commands/switching/svi');
const { roasCommands } = require('./commands/switching/roas');

// ===============================
// SERVICES
// ===============================
const { dhcpCommands } = require('./commands/services/dhcp');

// ===============================
// SECURITY
// ===============================
const { vpnCommands } = require('./commands/vpn/vpn');
const { aclCommands } = require('./commands/security/acl');
const { siteToSiteIpsecCommands } = require('./commands/vpn/ipsec-site-to-site');
const { remoteAccessIpsecCommands } = require('./commands/vpn/remote-access-ipsec');
const { isakmpPhaseCommands } = require('./commands/vpn/isakmp-phases');
const { greOverIpsecCommands } = require('./commands/vpn/gre-over-ipsec');
const { cryptoMapCommands } = require('./commands/security/crypto-map');
const { zoneBasedFirewallCommands } = require('./commands/security/zone-based-firewall');


// ===============================
// ACL ADVANCED
// ===============================
const { standardAclCommands } = require('./commands/security/acl-standard');
const { extendedAclCommands } = require('./commands/security/acl-extended');
const { namedAclCommands } = require('./commands/security/acl-named');
const { aclPlacementCommands } = require('./commands/security/acl-placement');


function dispatch(intent, input) {
  switch (intent.topic) {

    // ===== WAN =====
    case 'GRE_IPSEC': payload = greIpsecCommands(input, intent.mode); break;
    case 'GRE': payload = greCommands(input, intent.mode); break;
    case 'HDLC': payload = hdlcCommands(input, intent.mode); break;
    case 'PPP': payload = pppCommands(input, intent.mode); break;

    // ===== NAT =====
    case 'NAT_ORDER': payload = natOrderCommands(); break;
    case 'STATIC_NAT': payload = staticNatCommands(input, intent.mode); break;
    case 'DYNAMIC_NAT': payload = dynamicNatCommands(input, intent.mode); break;
    case 'PAT': payload = patCommands(input, intent.mode); break;

    // ===== FORTIGATE =====
    case 'FORTI_STATIC_NAT': payload = fortiStaticNat(); break;
    case 'FORTI_DYNAMIC_NAT': payload = fortiDynamicNatCommands(input, intent.mode); break;
    case 'FORTI_PAT': payload = fortiPatCommands(input, intent.mode); break;
    case 'FORTI_NAT_ORDER': payload = fortiNatOrderCommands(intent.mode); break;
    case 'FORTI_FIREWALL_POLICY': payload = fortiFirewallPolicyCommands(input, intent.mode); break;
    case 'FORTI_TRAFFIC_FLOW': payload = fortiTrafficFlowCommands(input, intent.mode); break;
    
    // ===== COMPARISON =====
    case 'CISCO_VS_FORTI_PACKET_FLOW': payload = ciscoVsFortiPacketFlow(intent.mode); break;
    case 'FORTI_FIREWALL_VS_CISCO_ACL': payload = fortiFirewallVsCiscoAclCommands(input, intent.mode); break;

    // ===== IPv6 =====
    case 'IPV6_ADDRESSING': payload = ipv6AddressingCommands(input, intent.mode); break;
    case 'IPV6_STATIC_ROUTE': payload = ipv6StaticRouteCommands(input, intent.mode); break;
    case 'OSPFV3': payload = ospfv3Commands(input, intent.mode); break;
    case 'IPV6_ACL': payload = ipv6AclCommands(input, intent.mode); break;

    // ===== ROUTING =====
    case 'FLOATING_STATIC': return floatingStaticCommands(input, intent.mode);
    case 'BGP': payload = bgpCommands(input, intent.mode); break;
    case 'OSPF': payload = ospfCommands(input, intent.mode); break;
    case 'EIGRP': payload = eigrpCommands(input, intent.mode); break;
    case 'RIP': payload = ripCommands(input, intent.mode); break;
    case 'STATIC': payload = staticRoutingCommands(input, intent.mode); break;
    case 'REDISTRIBUTION': payload = redistributionCommands(input, intent.mode); break;
    case 'DEFAULT_ROUTE': payload = defaultRouteCommands(input, intent.mode); break;
    case 'ADMIN_DISTANCE': payload = adminDistanceCommands(input, intent.mode); break;

    // ===== SWITCHING =====
    case 'VLAN': payload = vlanCommands(input, intent.mode); break;
    case 'TRUNK': payload = trunkCommands(input, intent.mode); break;
    case 'DTP': payload = dtpCommands(input, intent.mode); break;
    case 'STP': payload = stpCommands(input, intent.mode); break;
    case 'ETHERCHANNEL': payload = etherchannelCommands(input, intent.mode); break;
    case 'SVI': payload = sviCommands(input, intent.mode); break;
    case 'ROAS': payload = roasCommands(input, intent.mode); break;

    // ===== SERVICES =====
    case 'DHCP': payload = dhcpCommands(input, intent.mode); break;

    
    // ===== SECURITY =====
    case 'IPSEC_SITE_TO_SITE': payload = siteToSiteIpsecCommands(input, intent.mode); break;
    case 'REMOTE_ACCESS_IPSEC': payload = remoteAccessIpsecCommands(input, intent.mode); break;
    case 'ISAKMP_PHASES': payload = isakmpPhaseCommands(); break;
    case 'GRE_OVER_IPSEC': payload = greOverIpsecCommands(input); break;
    case 'VPN': payload = vpnCommands(input, intent.mode); break;
    case 'CRYPTO_MAP': payload = cryptoMapCommands(input, intent.mode); break;
    case 'ACL': payload = aclCommands(input, intent.mode); break;
    case 'ACL_STANDARD': payload = standardAclCommands(input, intent.mode); break;
    case 'ACL_EXTENDED': payload = extendedAclCommands(input, intent.mode); break;
    case 'ACL_NAMED': payload = namedAclCommands(input, intent.mode); break;
    case 'ACL_PLACEMENT': payload = aclPlacementCommands(); break;
    case 'ZONE_BASED_FIREWALL': payload = zoneBasedFirewallCommands(); break;


    
    default:
  return {
    summary: 'This topic is not yet implemented in NetWise',
    guidance: [
      'Try rephrasing the question',
      'Specify vendor (Cisco / FortiGate)',
      'Use keywords like "configure" or "not working"'
    ],
    external_references: [
      'Cisco Configuration Guides',
      'FortiGate Admin Guide',
      'RFC documentation'
    ],
    note: 'NetWise uses deterministic engines and does not guess configurations'
  };


  // 🔥 SINGLE EXIT POINT (IMPORTANT)
  return normalizeResponse({ intent, payload });
}
}


module.exports = { dispatch };
