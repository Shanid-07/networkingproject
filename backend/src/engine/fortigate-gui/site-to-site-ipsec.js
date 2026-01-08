/**
 * FortiGate GUI – Site-to-Site IPsec VPN
 * Phase E – GUI Engine
 */

function fortiGateGuiSiteToSiteIPsec(intent) {
  if (
    intent.domain !== 'fortigate' ||
    intent.topic !== 'IPSEC_SITE_TO_SITE'
  ) {
    return null;
  }

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – Site-to-Site IPsec VPN Configuration',

    fortigate_gui: [
      'Go to **VPN → IPsec Tunnels**',
      'Click **Create New**',
      'Select **Site to Site**',
      'Choose **Custom** (recommended for enterprise)',
      'Set **Remote Gateway** → <PEER_PUBLIC_IP>',
      'Select **Authentication Method** → Pre-shared Key',
      'Enter **Pre-shared Key** → <PSK>',
      'Set **IKE Version** → IKEv2 (recommended)',
      'Configure **Phase 1 Proposal** → AES256 / SHA256 / DH14',
      'Configure **Phase 2 Proposal** → AES256 / SHA256 / PFS14',
      'Set **Local Subnet** → <LOCAL_SUBNET>',
      'Set **Remote Subnet** → <REMOTE_SUBNET>',
      'Enable **Auto-negotiate**',
      'Click **OK**'
    ],

    verification: [
      'Go to **VPN → IPsec Monitor**',
      'Confirm tunnel status is **UP**',
      'Check **Bytes In/Out** counters',
      'Ping remote subnet from LAN host'
    ],

    common_mistakes: [
      'Phase 1 or Phase 2 mismatch',
      'Incorrect local/remote subnet',
      'NAT device in front without NAT-T',
      'Firewall policy missing',
      'Asymmetric routing'
    ]
  };
}

module.exports = { fortiGateGuiSiteToSiteIPsec };
