/**
 * GRE over IPsec Command Engine
 * CCNP / CCIE aligned
 */

function greIpsecCommands(input, mode) {

  if (mode === 'CONFIG') {
    return {
      summary: 'GRE over IPsec – Secure Tunnel Configuration',
      explanation: [
        'GRE provides encapsulation and routing protocol support',
        'IPsec provides encryption, authentication, and integrity',
        'GRE over IPsec is widely used in enterprise WANs'
      ],
      commands: {
        cisco_ios: `
! === ISAKMP PHASE 1 ===
crypto isakmp policy 10
 encr aes
 hash sha
 authentication pre-share
 group 14
 lifetime 86400

crypto isakmp key cisco123 address 2.2.2.2

! === IPSEC PHASE 2 ===
crypto ipsec transform-set GRE-SET esp-aes esp-sha-hmac
 mode transport

crypto ipsec profile GRE-IPSEC
 set transform-set GRE-SET

! === GRE TUNNEL ===
interface Tunnel0
 ip address 10.10.10.1 255.255.255.252
 tunnel source GigabitEthernet0/0
 tunnel destination 2.2.2.2
 tunnel protection ipsec profile GRE-IPSEC
`
      }
    };
  }

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'GRE over IPsec Troubleshooting – Tunnel or Encryption Issues',
      checklist: [
        'Verify ISAKMP SA: show crypto isakmp sa',
        'Verify IPsec SA: show crypto ipsec sa',
        'Ensure GRE tunnel is up/up',
        'Check tunnel source and destination reachability',
        'Confirm pre-shared keys match',
        'Verify transform-set and IPsec profile'
      ]
    };
  }

  return {
    summary: 'Unsupported mode'
  };
}

module.exports = { greIpsecCommands };
