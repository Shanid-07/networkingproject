/**
 * FortiGate GUI – Remote Access IPsec VPN
 * Phase E – GUI Engine
 */

function fortiGateGuiRemoteAccessIPsec(intent) {
  if (
    intent.domain !== 'fortigate' ||
    intent.topic !== 'REMOTE_ACCESS_IPSEC'
  ) {
    return null;
  }

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – Remote Access IPsec VPN Configuration',

    fortigate_gui: [
      'Go to **VPN → IPsec Tunnels**',
      'Click **Create New**',
      'Select **Remote Access**',
      'Choose **Custom** configuration',
      'Set **Incoming Interface** → <WAN_INTERFACE>',
      'Set **Authentication Method** → Pre-shared Key',
      'Enter **Pre-shared Key** → <PSK>',
      'Enable **IKEv2**',
      'Configure **Phase 1 Proposal** → AES256 / SHA256 / DH14',
      'Configure **Phase 2 Proposal** → AES256 / SHA256',
      'Enable **Mode Config**',
      'Assign **IP Pool** → <VPN_CLIENT_POOL>',
      'Set **DNS Servers** → <DNS_IP>',
      'Bind **User Group** → <VPN_USERS>',
      'Click **OK**'
    ],

    verification: [
      'Go to **VPN → IPsec Monitor**',
      'Confirm client tunnel is **Connected**',
      'Check assigned IP from pool',
      'Ping internal LAN resources'
    ],

    common_mistakes: [
      'User group not assigned',
      'Mode-config disabled',
      'Firewall policy missing',
      'Incorrect IP pool subnet',
      'Client not using IKEv2'
    ]
  };
}

module.exports = { fortiGateGuiRemoteAccessIPsec };
