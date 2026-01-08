/**
 * Deterministic Intent Detection Engine
 * CCNP / CCIE aligned
 * Rule-based (NO AI, NO ML)
 *
 * - Order matters
 * - Deterministic logic only
 * - No guessing, no hallucination
 */

function detectIntent(input) {
  const text = input.toLowerCase();

  // ===============================
  // STEP 1: Detect troubleshooting context
  // ===============================
  const isTroubleshooting =
    text.includes('not working') ||
    text.includes('cannot') ||
    text.includes('not fortigate') ||
    text.includes('traffic works on') ||
    text.includes('issue') ||
    text.includes('problem') ||
    text.includes('down') ||
    text.includes('loop') ||
    text.includes('mismatch') ||
    text.includes('blocked') ||
    text.includes('fail') ||
    text.includes('failed') ||
    text.includes('drop') ||
    text.includes('dropped') ||
    text.includes('deny') ||
    text.includes('denied') ||
    text.includes('no traffic') ||
    text.includes('not fortigate') ||
    text.includes('traffic works on') ||
    text.includes('authentication failed');

  // ===============================
// FORTIGATE GUI OVERRIDE (TOP PRIORITY)
// ===============================
const lower = input.toLowerCase();

  if (lower.includes('fortigate') && lower.includes('gui')) {

    // 🔐 Site-to-Site IPsec (GUI)
    if (
      lower.includes('site to site') ||
      lower.includes('site-to-site') ||
      lower.includes('s2s') ||
      (lower.includes('ipsec') && lower.includes('tunnel'))
    ) {
      return {
        domain: 'fortigate',
        topic: 'IPSEC_SITE_TO_SITE',
        mode: 'CONFIG',
        raw: input
      };
    }
    
    // 🔐 Remote Access IPsec (Client VPN)
    if (
      lower.includes('remote access') ||
      lower.includes('client vpn') ||
      lower.includes('dialup vpn')
    ) {
      return {
        domain: 'fortigate',
        topic: 'REMOTE_ACCESS_IPSEC',
        mode: 'CONFIG',
        raw: input
      };
    }

    
    // 🔥 SD-WAN (MUST BE FIRST)
    if (
      lower.includes('sdwan') ||
      lower.includes('sd-wan') ||
      lower.includes('wan load balancing')
    ) {
      return {
        domain: 'fortigate',
        topic: 'SD_WAN',
        mode: 'CONFIG',
        raw: input
      };
    }
    
    // Firewall Policy
    if (lower.includes('firewall') || lower.includes('policy')) {
      return {
        domain: 'fortigate',
        topic: 'FORTI_FIREWALL_POLICY',
        mode: 'CONFIG',
        raw: input
      };
    }

    // Static NAT / VIP
    if (
      lower.includes('static nat') ||
      lower.includes('vip') ||
      lower.includes('port forward')
    ) {
      return {
        domain: 'fortigate',
        topic: 'STATIC_NAT_VIP',
        mode: 'CONFIG',
        raw: input
      };
    }

    // FortiGate GUI – SSL VPN
    if (
      lower.includes('ssl vpn') ||
      lower.includes('web vpn') ||
      lower.includes('remote access ssl')
    ) {
      return {
        domain: 'fortigate',
        topic: 'SSL_VPN',
        mode: 'CONFIG',
        raw: input
      };
    }

    // FortiGate GUI – HA
    if (
      lower.includes('ha') ||
      lower.includes('high availability')
    ) {
      return {
        domain: 'fortigate',
        topic: 'HA',
        mode: 'CONFIG',
        raw: input
      };
    }

    // Interface
    if (
      lower.includes('interface') ||
      lower.includes('lan') ||
      lower.includes('wan') ||
      lower.includes('vlan')
    ) {
      return {
        domain: 'fortigate',
        topic: 'INTERFACE',
        mode: 'CONFIG',
        raw: input
      };
    }
  
    // Static Route (FortiGate GUI)
    if (
      lower.includes('fortigate') &&
      lower.includes('gui') &&
      (lower.includes('static route') || lower.includes('route'))
    ) {
      return {
        domain: 'fortigate',
        topic: 'STATIC_ROUTE',
        mode: 'CONFIG',
        raw: input
      };
    }
    // DHCP Server
    if (
      lower.includes('dhcp') ||
      lower.includes('dhcp server')
    ) {
      return {
        domain: 'fortigate',
        topic: 'DHCP_SERVER',
        mode: 'CONFIG',
        raw: input
      };
    }
     
  }

  // ===============================
  // STEP 2: WAN (ORDER MATTERS)
  // ===============================

  // GRE OVER IPSEC (MOST SPECIFIC FIRST)
  if (
    text.includes('gre over ipsec') ||
    text.includes('gre ipsec') ||
    text.includes('tunnel protection ipsec') ||
    text.includes('ipsec profile gre')
  ) {
    return { domain: 'wan', topic: 'GRE_IPSEC', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // GRE
  if (text.includes('gre') || text.includes('gre tunnel') || text.includes('tunnel interface')) {
    return { domain: 'wan', topic: 'GRE', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // HDLC
  if (text.includes('hdlc')) {
    return { domain: 'wan', topic: 'HDLC', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // PPP / PAP / CHAP
  if (text.includes('ppp') || text.includes('pap') || text.includes('chap')) {
    return { domain: 'wan', topic: 'PPP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  

  // FortiGate GUI – Interface
  if (
    input.includes('fortigate') &&
    input.includes('interface')
  ) {
    return {
     domain: 'fortigate',
      topic: 'INTERFACE',
      mode: input.includes('not working') ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }


  // ===============================
  // CISCO vs FORTIGATE PACKET FLOW
  // ===============================
  if (
    text.includes('cisco vs fortigate') ||
    text.includes('fortigate vs cisco') ||
    text.includes('packet flow comparison') ||
    text.includes('traffic works on cisco') ||
    text.includes('packet dropped in cisco vs fortigate')
  ) {
    return {
      domain: 'comparison',
      topic: 'CISCO_VS_FORTI_PACKET_FLOW',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONCEPT'
    };
  }

  // FORTIGATE – NAT ORDER OF OPERATION
  // ===============================
  if (
    text.includes('fortigate nat order') ||
    text.includes('fortigate nat order of operation') ||
    text.includes('vip vs policy nat') ||
    text.includes('fortigate nat order not working')
  ) {
    return {
      domain: 'fortigate',
      topic: 'FORTI_NAT_ORDER',
      mode: text.includes('not working') ? 'TROUBLESHOOTING' : 'CONCEPT'
    };
  }
  
  
  // ===============================
  // STEP 3: NAT (ORDER MATTERS)
  // ===============================

  // NAT ORDER OF OPERATION (PRE / POST NAT)
  if (
    text.includes('nat order') ||
    text.includes('order of nat') ||
    text.includes('pre nat') ||
    text.includes('post nat') ||
    text.includes('nat order of operation')
  ) {
    return { domain: 'nat', topic: 'NAT_ORDER', mode: 'CONCEPT' };
  }

  // FORTIGATE – STATIC NAT (VIP)
  // ===============================
  if (
    text.includes('fortigate static nat') ||
    text.includes('fortigate vip') ||
    text.includes('forti static nat')
  ) {
    return {
      domain: 'fortigate',
      topic: 'FORTI_STATIC_NAT',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }

  // STATIC NAT
  if (text.includes('static nat') || text.includes('one to one nat') || text.includes('1:1 nat')) {
    return { domain: 'nat', topic: 'STATIC_NAT', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  
// FORTIGATE – DYNAMIC NAT (IP POOL)
// ===============================
  if (
    text.includes('fortigate dynamic nat') ||
    text.includes('fortigate ip pool') ||
    text.includes('forti dynamic nat')
  ) {
    return {
      domain: 'fortigate',
      topic: 'FORTI_DYNAMIC_NAT',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }
  
  // DYNAMIC NAT
  if (text.includes('dynamic nat') || text.includes('nat pool') || text.includes('many to many nat')) {
    return { domain: 'nat', topic: 'DYNAMIC_NAT', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // FortiGate PAT / NAT Overload
  if (
    text.includes('fortigate pat') ||
    text.includes('fortigate nat overload') ||
    text.includes('fortigate source nat')
  ) {
    return {
      domain: 'fortigate',
      topic: 'FORTI_PAT',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }

  // PAT / NAT OVERLOAD
  if (text.includes('pat') || text.includes('nat overload') || text.includes('many to one nat')) {
    return { domain: 'nat', topic: 'PAT', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }
  
  
  //================================
  // STEP 4: IPv6 (NEW)
  // ===============================
  if (
    text.includes('ipv6 addressing') ||
    text.includes('ipv6 address') ||
    text.includes('eui-64') ||
    text.includes('link-local ipv6') ||
    text.includes('global unicast ipv6')
  ) {
    return {
      domain: 'ipv6',
      topic: 'IPV6_ADDRESSING',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }

  // IPv6 STATIC ROUTE
  if (
    text.includes('ipv6 static route') ||
    text.includes('ipv6 route') ||
    text.includes('ipv6 default route')
  ) {
  return {
      domain: 'ipv6',
      topic: 'IPV6_STATIC_ROUTE',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }

  // OSPFv3 (IPv6 OSPF)
  if (
    text.includes('ospfv3') ||
    text.includes('ospf v3') ||
    (text.includes('ospf') && text.includes('ipv6'))
  ) {
    return {
      domain: 'ipv6',
      topic: 'OSPFV3',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }
  
  //  IPV6 SECURITY 'ACL'
  if (
    text.includes('ipv6 acl') ||
    text.includes('ipv6 access list') ||
    text.includes('ipv6 traffic filter')
  ) {
    return {
      domain: 'ipv6',
      topic: 'IPV6_ACL',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }

  // ===============================
  // STEP 4: ROUTING
  // ===============================
  
  // FLOATING STATIC ROUTE
  if (
    text.includes('floating static') ||
    text.includes('backup static') ||
    text.includes('static failover')
  ) {
    return {
     domain: 'routing',
      topic: 'FLOATING_STATIC',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }
  
  // ROUTE REDISTRIBUTION (CHECK FIRST)
  if (
    text.includes('redistribution') ||
    text.includes('redistribute') ||
    text.includes('route redistribution')
  ) {
    return {
      domain: 'routing',
      topic: 'REDISTRIBUTION',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }
  
  if (text.includes('administrative distance') || text.includes(' ad ')) {
    return { domain: 'routing', topic: 'ADMIN_DISTANCE', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('default route') || text.includes('0.0.0.0')) {
    return { domain: 'routing', topic: 'DEFAULT_ROUTE', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }


  if (text.includes('bgp')) {
    return { domain: 'routing', topic: 'BGP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('ospf')) {
    return { domain: 'routing', topic: 'OSPF', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('eigrp')) {
    return { domain: 'routing', topic: 'EIGRP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('rip')) {
    return { domain: 'routing', topic: 'RIP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('ip route') || text.includes('static route')) {
    return { domain: 'routing', topic: 'STATIC', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // ===============================
  // STEP 5: SWITCHING
  // ===============================
  // ===== ROUTER ON A STICK (ROAS) =====
  if (
    text.includes('router on a stick') ||
    text.includes('roas') ||
    text.includes('inter vlan routing')
  ) {
    return {
     domain: 'switching',
      topic: 'ROAS',
      mode: text.includes('not working') ? 'TROUBLESHOOTING' : 'CONFIG'
    };
  }


  if (text.includes('svi') || text.includes('interface vlan')) {
    return { domain: 'switching', topic: 'SVI', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('stp') || text.includes('spanning tree')) {
    return { domain: 'switching', topic: 'STP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('etherchannel') || text.includes('port-channel')) {
    return { domain: 'switching', topic: 'ETHERCHANNEL', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('dtp')) {
    return { domain: 'switching', topic: 'DTP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('trunk')) {
    return { domain: 'switching', topic: 'TRUNK', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  if (text.includes('vlan')) {
    return { domain: 'switching', topic: 'VLAN', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // ===============================
  // STEP 6: SERVICES
  // ===============================
  if (text.includes('dhcp') || text.includes('ip helper') || text.includes('helper-address')) {
    return { domain: 'services', topic: 'DHCP', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // ===============================
  // STEP 7: SECURITY
  // ===============================

  // CRYPTO MAP 
  if (
    text.includes('crypto map') ||
    text.includes('ipsec crypto map') ||
    text.includes('vpn crypto map')
  ) {
    return { domain: 'security', topic: 'CRYPTO_MAP', mode: 'CONFIG' };
  }

  // SITE-TO-SITE IPSEC – TROUBLESHOOTING
  if (
    /not working|down|failed|phase 1|phase 2/i.test(text) &&
    (
      text.includes('site to site ipsec') ||
      text.includes('site-to-site ipsec') ||
      text.includes('l2l ipsec')
    )
  ) {
    return {
      domain: 'security',
      topic: 'IPSEC_SITE_TO_SITE',
      mode: 'TROUBLESHOOTING'
    };
  }


  // ✅ SITE-TO-SITE IPSEC
  if (
    text.includes('site to site ipsec') ||
    text.includes('site-to-site ipsec') ||
    text.includes('l2l ipsec')
  ) {
    return { domain: 'security', topic: 'IPSEC_SITE_TO_SITE', mode: 'CONFIG' };
  }
  
  // REMOTE ACCESS IPSEC – TROUBLESHOOTING
  if (
    /not working|failed|cannot connect|authentication/i.test(text) &&
    (
      text.includes('remote access ipsec') ||
      text.includes('ipsec remote access') ||
      text.includes('vpn client ipsec')
    )
  ) {
    return {
      domain: 'security',
      topic: 'REMOTE_ACCESS_IPSEC',
      mode: 'TROUBLESHOOTING'
    };
  }

  
  //Remote access ipsec
  if (
    text.includes('remote access ipsec') ||
    text.includes('ipsec remote access') ||
    text.includes('vpn client ipsec')
  ) {
    return { domain: 'security', topic: 'REMOTE_ACCESS_IPSEC', mode: 'CONFIG' };
  }

  // 🔐 ISAKMP / IKE PHASE 1 & PHASE 2
  if (
    text.includes('isakmp') ||
    text.includes('ike phase 1') ||
    text.includes('ike phase 2') ||
    text.includes('phase 1') ||
    text.includes('phase 2')
  ) {
    return { domain: 'security', topic: 'ISAKMP_PHASES', mode: 'CONCEPT' };
  }

  // VPN – GRE OVER IPSEC (CONFIG ONLY)
  if (
    text.includes('gre over ipsec') ||
    text.includes('gre ipsec') ||
    text.includes('tunnel protection ipsec') ||
    text.includes('ipsec profile gre')
  ) {
    return { domain: 'security', topic: 'GRE_OVER_IPSEC', mode: 'CONFIG' };
  }
  
  // ===============================
  // FORTIGATE vs CISCO – FIREWALL / ACL
  // ===============================
  if (
    text.includes('fortigate firewall vs cisco acl') ||
    text.includes('cisco acl vs fortigate firewall') ||
    text.includes('acl vs firewall policy') ||
    text.includes('firewall policy vs acl')
  ) {
    return {
      domain: 'comparison',
      topic: 'FORTI_FIREWALL_VS_CISCO_ACL',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONCEPT'
    };
  }
   
  // ===============================
  // FORTIGATE TRAFFIC FLOW
  // ===============================
  if (
    text.includes('fortigate traffic flow') ||
    text.includes('fortigate packet flow') ||
    text.includes('traffic flow in fortigate') ||
    text.includes('packet dropped in fortigate')
  ) {
    return {
      domain: 'fortigate',
      topic: 'FORTI_TRAFFIC_FLOW',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONCEPT'
    };
  }
  
  // ===============================
  // FORTIGATE FIREWALL POLICY
  // ===============================
  if (
    text.includes('fortigate firewall policy') ||
    text.includes('fortigate policy') ||
    text.includes('firewall policy') ||
    text.includes('policy not working')
  ) {
    return {
     domain: 'fortigate',
      topic: 'FORTI_FIREWALL_POLICY',
      mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONCEPT'
    };
  }
  
  // ACL TYPES (ORDER MATTERS)


  // STANDARD ACL
  if (text.includes('standard acl')) {
  return {
    domain: 'security',
    topic: 'ACL_STANDARD',
    mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // EXTENDED ACL
  if (text.includes('extended acl')) {
  return {
    domain: 'security',
    topic: 'ACL_EXTENDED',
    mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // NAMED ACL
  if (text.includes('named acl')) {
  return {
    domain: 'security',
    topic: 'ACL_NAMED',
    mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  // ACL PLACEMENT
  if (
    text.includes('acl placement') ||
    text.includes('inbound outbound acl')) {
  return {
    domain: 'security',
    topic: 'ACL_PLACEMENT',
    mode: 'CONCEPT' };
  }

  // ZONE-BASED FIREWALL – TROUBLESHOOTING
  if (
    /not working|blocked|dropped|no traffic|not passing/i.test(text) &&
    (
      text.includes('zone based firewall') ||
      text.includes('zone-based firewall') ||
      text.includes('zbf') ||
      text.includes('zone pair') ||
      text.includes('zone policy')
    )
  ) {
    return {
      domain: 'security',
      topic: 'ZONE_BASED_FIREWALL',
      mode: 'TROUBLESHOOTING'
    };
  }
  
  // ZONE-BASED FIREWALL (ZBF)
  if (
    text.includes('zone based firewall') ||
    text.includes('zone-based firewall') ||
    text.includes('zbf') ||
    text.includes('zone pair') ||
    text.includes('zone policy')
  ) {
    return {
      domain: 'security',
      topic: 'ZONE_BASED_FIREWALL',
      mode: 'CONCEPT'
    };
  }
  
  //ACL
  if (text.includes('acl') || text.includes('access list')) {
    return { domain: 'security', topic: 'ACL', mode: isTroubleshooting ? 'TROUBLESHOOTING' : 'CONFIG' };
  }

  
 

  // ===============================
  // FALLBACK
  // ===============================
  return { domain: 'unknown', topic: 'unknown', mode: 'unknown', raw: input  };
}

module.exports = { detectIntent };
