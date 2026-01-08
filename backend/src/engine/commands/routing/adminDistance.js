function adminDistanceCommands(input) {
  return {
    summary: "Administrative Distance – Route selection priority between routing sources",

    commands: {
      cisco_ios: `
! DEFAULT ADMINISTRATIVE DISTANCE VALUES
! Connected: 0
! Static: 1
! EIGRP (internal): 90
! OSPF: 110
! RIP: 120
! EIGRP (external): 170
! iBGP: 200
! eBGP: 20

! CHANGE ADMINISTRATIVE DISTANCE (STATIC)
ip route <DESTINATION> <MASK> <NEXT_HOP> <DISTANCE>

! CHANGE AD FOR OSPF
router ospf <OSPF_PID>
 distance <DISTANCE>

! CHANGE AD FOR EIGRP
router eigrp <ASN>
 distance eigrp <INTERNAL_DISTANCE> <EXTERNAL_DISTANCE>
`,

      fortigate: `
config router ospf
 set distance <DISTANCE>
end
`
    },

    verification: [
      "show ip route",
      "show ip protocols"
    ],

    common_mistakes: [
      "Lowering AD without understanding impact",
      "Accidentally preferring backup routes",
      "Creating routing loops by AD manipulation"
    ],

    interview_notes: [
      "Lower AD is always preferred",
      "AD is local to the router",
      "AD is evaluated before routing metric"
    ]
  };
}

module.exports = { adminDistanceCommands };
