/**
 * FortiGate GUI – SSL VPN (Web + Tunnel Mode)
 * Phase E – GUI Engine
 */

function fortiGateGuiSSLVPN(intent) {
  if (intent.domain !== 'fortigate') return null;
  if (intent.topic !== 'SSL_VPN') return null;

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – SSL VPN (Web & Tunnel Mode) Configuration',

    fortigate_gui: [
      'Go to **VPN → SSL-VPN Settings**',
      'Enable **SSL-VPN**',
      'Set **Listen on Interface** → <WAN_INTERFACE>',
      'Set **Listen on Port** → 443 (default)',
      '',
      '**Create SSL VPN Portal**',
      'Go to **VPN → SSL-VPN Portals**',
      'Click **Create New**',
      'Set **Name** → <SSL_PORTAL_NAME>',
      'Enable **Tunnel Mode** (recommended)',
      'Assign **IP Pool** → <SSL_VPN_IP_POOL>',
      'Enable **Split Tunneling** if required',
      'Click **OK**',
      '',
      '**Create User Group**',
      'Go to **User & Authentication → User Groups**',
      'Create group → <SSL_VPN_USERS>',
      'Add local or LDAP users',
      '',
      '**Bind Portal to Group**',
      'Go back to **SSL-VPN Settings**',
      'Under **Authentication/Portal Mapping**',
      'Select **User Group** → <SSL_VPN_USERS>',
      'Assign **Portal** → <SSL_PORTAL_NAME>',
      '',
      '**Create Firewall Policy**',
      'Go to **Policy & Objects → Firewall Policy**',
      'Incoming Interface → **ssl.root**',
      'Outgoing Interface → <LAN_INTERFACE>',
      'Source → <SSL_VPN_IP_POOL>',
      'Destination → <LAN_SUBNET>',
      'Service → ALL',
      'Action → ACCEPT',
      'Enable **NAT** if required',
      'Click **OK**'
    ],

    common_mistakes: [
      'Missing firewall policy from ssl.root',
      'Wrong IP pool assigned',
      'Portal not mapped to user group',
      'Split tunneling misconfigured',
      'Client cannot reach internal DNS'
    ]
  };
}

module.exports = { fortiGateGuiSSLVPN };
