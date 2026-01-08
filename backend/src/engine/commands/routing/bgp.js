/**
 * BGP – Configuration & Troubleshooting Engine
 * CCNP / CCIE aligned
 */

function bgpCommands(input, mode) {

  // ===============================
  // CONFIGURATION MODE
  // ===============================
  if (mode === 'CONFIG') {
    return {
      summary: 'BGP – Border Gateway Protocol (Inter-domain routing)',

      theory: [
        'BGP is a path-vector routing protocol used between autonomous systems',
        'Uses TCP port 179 for neighbor relationships',
        'Supports policy-based routing decisions',
        'BGP does not auto-discover neighbors'
      ],

      syntax_required: [
        { key: 'LOCAL_AS', description: 'Local Autonomous System number' },
        { key: 'NEIGHBOR_IP', description: 'BGP neighbor IP address' },
        { key: 'REMOTE_AS', description: 'Remote Autonomous System number' },
        { key: 'NETWORK', description: 'Network to advertise into BGP' },
        { key: 'MASK', description: 'Subnet mask' }
      ],

      config: {
        cisco: `
router bgp <LOCAL_AS>
 bgp log-neighbor-changes
 neighbor <NEIGHBOR_IP> remote-as <REMOTE_AS>

 network <NETWORK> mask <MASK>
        `,

        fortigate_cli: `
config router bgp
 set as <LOCAL_AS>
 config neighbor
  edit <NEIGHBOR_IP>
   set remote-as <REMOTE_AS>
  next
 end
end
        `,

        fortigate_gui: [
          'Network → BGP',
          'Enable BGP',
          'Set Local AS',
          'Add Neighbor IP and Remote AS',
          'Add Network under Networks section'
        ]
      },

      verification: [
        'show ip bgp summary',
        'show ip bgp',
        'show tcp brief | include 179'
      ],

      common_mistakes: [
        'Neighbor AS mismatch',
        'TCP port 179 blocked',
        'Missing network statement',
        'No route in routing table to advertise'
      ],

      interview_questions: [
        'Difference between iBGP and eBGP?',
        'Why does BGP require TCP?',
        'What is next-hop-self?',
        'What attributes influence BGP best path selection?'
      ]
    };
  }

  // ===============================
  // TROUBLESHOOTING MODE
  // ===============================
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'BGP Troubleshooting – TAC Decision Tree',

      troubleshooting: [
        {
          step: 1,
          question: 'Is BGP process running?',
          check: 'show ip protocols',
          if_no: 'BGP not configured or wrong AS',
          if_yes: 'Proceed to next step'
        },
        {
          step: 2,
          question: 'Is TCP session established?',
          check: 'show tcp brief | include 179',
          if_no: 'Check ACL, firewall, routing',
          if_yes: 'Proceed to next step'
        },
        {
          step: 3,
          question: 'Is neighbor in Established state?',
          check: 'show ip bgp summary',
          if_no: 'Check remote-as mismatch',
          if_yes: 'Proceed to next step'
        },
        {
          step: 4,
          question: 'Are routes being advertised?',
          check: 'show ip bgp',
          if_no: 'Network not in routing table',
          if_yes: 'Proceed to next step'
        },
        {
          step: 5,
          question: 'Are routes received but not installed?',
          check: 'show ip route bgp',
          if_no: 'Check administrative distance or next-hop reachability',
          if_yes: 'BGP is functioning'
        }
      ]
    };
  }
}

module.exports = { bgpCommands };
