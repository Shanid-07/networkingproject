function ripCommands(input) {
  return {
    summary: "RIP v2 – Legacy distance-vector routing protocol",

    commands: {
      cisco_ios: `
router rip
 version 2
 no auto-summary
 network <NETWORK>
`,

      fortigate: `
config router rip
 set version 2
config network
 edit <NETWORK>
 next
end
`
    },

    verification: [
      "show ip route rip",
      "show ip protocols"
    ],

    common_mistakes: [
      "Auto-summary enabled",
      "RIP v1 instead of v2",
      "Incorrect network statement"
    ],

    interview_notes: [
      "RIP uses hop-count metric",
      "Maximum hop count is 15",
      "RIP uses UDP port 520"
    ]
  };
}

module.exports = { ripCommands };
