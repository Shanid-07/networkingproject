function defaultRouteCommands(input) {
  return {
    summary: "Default Route Behavior – Gateway of last resort",

    commands: {
      cisco_ios: `
! STATIC DEFAULT ROUTE
ip route 0.0.0.0 0.0.0.0 <NEXT_HOP>

! OSPF DEFAULT ROUTE
router ospf <OSPF_PID>
 default-information originate

! EIGRP DEFAULT ROUTE
ip route 0.0.0.0 0.0.0.0 <NEXT_HOP>
router eigrp <ASN>
 redistribute static

! BGP DEFAULT ROUTE
router bgp <LOCAL_AS>
 network 0.0.0.0
`,

      fortigate: `
config router static
 edit 1
  set dst 0.0.0.0/0
  set gateway <NEXT_HOP>
 next
end
`
    },

    verification: [
      "show ip route",
      "show ip protocols",
      "show ip bgp"
    ],

    common_mistakes: [
      "Missing default route in routing table",
      "Forgetting 'default-information originate' in OSPF",
      "Redistribution not configured in EIGRP",
      "Default route not advertised to neighbors"
    ],

    interview_notes: [
      "0.0.0.0/0 is the gateway of last resort",
      "OSPF requires default route present before originate",
      "EIGRP advertises default via static redistribution",
      "BGP default route is commonly used in ISP networks"
    ]
  };
}

module.exports = { defaultRouteCommands };
