/**
 * GRE – Generic Routing Encapsulation
 * Phase C – Placeholder-based Configuration
 * CONFIG + TROUBLESHOOTING
 */

function greCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'GRE Troubleshooting – Tunnel Not Passing Traffic',

      troubleshooting: [
        'Verify tunnel source and destination IPs',
        'Check underlay IP connectivity (ping source to destination)',
        'Verify tunnel interface is up/up',
        'Check MTU and fragmentation issues',
        'Ensure routing exists for tunnel destination'
      ],

      verification: [
        'show interface tunnel <TUNNEL_ID>',
        'show ip route',
        'ping <TUNNEL_DESTINATION> source <TUNNEL_SOURCE>'
      ],

      common_mistakes: [
        'Tunnel destination unreachable',
        'Wrong tunnel source interface',
        'GRE blocked by firewall',
        'No routing protocol enabled over tunnel'
      ]
    };
  }

  // CONFIG MODE
  return {
    summary: 'GRE – Generic Routing Encapsulation',

    theory: [
      'GRE creates a virtual point-to-point tunnel',
      'GRE supports multicast and routing protocols',
      'GRE does NOT provide encryption'
    ],

    syntax_required: [
      { key: 'TUNNEL_ID', description: 'Tunnel interface number (e.g., Tunnel0)' },
      { key: 'TUNNEL_SOURCE', description: 'Tunnel source interface or IP' },
      { key: 'TUNNEL_DESTINATION', description: 'Remote tunnel destination IP' },
      { key: 'TUNNEL_IP', description: 'Tunnel interface IP address' },
      { key: 'TUNNEL_MASK', description: 'Tunnel subnet mask' }
    ],

    config: {
      cisco: `
interface Tunnel<TUNNEL_ID>
 ip address <TUNNEL_IP> <TUNNEL_MASK>
 tunnel source <TUNNEL_SOURCE>
 tunnel destination <TUNNEL_DESTINATION>
 tunnel mode gre ip
 no shutdown
`
    },

    verification: [
      'show interface tunnel <TUNNEL_ID>',
      'show ip route',
      'ping <REMOTE_TUNNEL_IP>'
    ],

    interview_questions: [
      'Why GRE is used instead of IPsec alone?',
      'Can routing protocols run over GRE?',
      'Why GRE is insecure by itself?'
    ]
  };
}

module.exports = { greCommands };
