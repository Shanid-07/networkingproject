/**
 * NAT / PAT Command Engine
 */

function natCommands(input) {
  return {
    summary: "Network Address Translation (NAT / PAT)",

    commands: {
      cisco_ios: `
ip access-list standard NAT_ACL
 permit <LAN_SUBNET>
ip nat inside source list NAT_ACL interface <OUTSIDE_INTERFACE> overload
`,

      fortigate: `
config firewall policy
 edit 1
  set srcintf "lan"
  set dstintf "wan"
  set action accept
  set nat enable
 next
end
`
    },

    verification: [
      "show ip nat translations",
      "show ip nat statistics"
    ],

    commonMistakes: [
      "Inside/Outside interfaces not defined",
      "ACL does not match traffic",
      "NAT conflicts with VPN"
    ]
  };
}

module.exports = { natCommands };
