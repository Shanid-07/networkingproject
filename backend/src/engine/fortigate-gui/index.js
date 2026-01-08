const { fortiGateGuiInterfaceTroubleshooting } = require('./interface-troubleshooting');
const { fortiGateGuiInterface } = require('./interface');
const { fortiGateGuiFirewallPolicy } = require('./firewall-policy');
const { fortiGateGuiStaticNATVIP } = require('./static-nat-vip');
const { fortiGateGuiStaticRoute } = require('./static-route');
const { fortiGateGuiDHCPServer } = require('./dhcp-server');
const { fortiGateGuiSDWAN } = require('./sd-wan');
const { fortiGateGuiSiteToSiteIPsec } = require('./site-to-site-ipsec');
const { fortiGateGuiRemoteAccessIPsec } = require('./remote-access-ipsec');
const { fortiGateGuiSSLVPN } = require('./ssl-vpn');
const { fortiGateGuiHA } = require('./ha');

function runFortiGateGUIEngine(intent) {
  if (intent.domain !== 'fortigate') return null;

  switch (intent.topic) {

    case 'FORTI_FIREWALL_POLICY':
      return fortiGateGuiFirewallPolicy(intent);

    case 'STATIC_NAT_VIP':
      return fortiGateGuiStaticNATVIP(intent);

    case 'INTERFACE':
      return fortiGateGuiInterface(intent);

    case 'INTERFACE_TROUBLESHOOTING':
      return fortiGateGuiInterfaceTroubleshooting(intent);

    case 'STATIC_ROUTE':
      return fortiGateGuiStaticRoute(intent);  
    
    case 'DHCP_SERVER':
      return fortiGateGuiDHCPServer(intent);
    
    case 'SD_WAN':
      return fortiGateGuiSDWAN(intent);
    
    case 'IPSEC_SITE_TO_SITE':
      return fortiGateGuiSiteToSiteIPsec(intent);
    
    case 'HA':
      return fortiGateGuiHA(intent);
    
    case 'REMOTE_ACCESS_IPSEC':
      return fortiGateGuiRemoteAccessIPsec(intent);
    
    case 'SSL_VPN':
      return fortiGateGuiSSLVPN(intent);
    
    default:
      return null;
  }
}

module.exports = { runFortiGateGUIEngine };
