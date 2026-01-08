/**
 * HDLC – WAN Encapsulation
 * Phase C – Placeholder-based Configuration
 * CONFIG + TROUBLESHOOTING
 */

function hdlcCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'HDLC Troubleshooting – Serial Link Issues',

      troubleshooting: [
        'Verify both ends use HDLC (Cisco HDLC is proprietary)',
        'Check interface status (up/up)',
        'Check clock rate on DCE side',
        'Verify encapsulation mismatch',
        'Check keepalive counters'
      ],

      verification: [
        'show interfaces serial <SERIAL_INTERFACE>',
        'show controllers serial <SERIAL_INTERFACE>',
        'show running-config interface <SERIAL_INTERFACE>'
      ],

      common_mistakes: [
        'Clock rate missing on DCE side',
        'HDLC configured on one side only',
        'Using PPP on one end and HDLC on the other'
      ]
    };
  }

  // CONFIG MODE
  return {
    summary: 'HDLC – High-Level Data Link Control',

    theory: [
      'HDLC is a Cisco default WAN encapsulation for serial links',
      'It is simple, fast, and does not support authentication',
      'Cisco HDLC is proprietary (both ends must be Cisco)'
    ],

    syntax_required: [
      { key: 'SERIAL_INTERFACE', description: 'Serial interface (e.g., Serial0/0/0)' },
      { key: 'CLOCK_RATE', description: 'Clock rate (DCE side only)' }
    ],

    config: {
      cisco: `
interface <SERIAL_INTERFACE>
 encapsulation hdlc
 clock rate <CLOCK_RATE>
 no shutdown
`
    },

    verification: [
      'show interfaces serial <SERIAL_INTERFACE>',
      'ping <REMOTE_IP>'
    ],

    interview_questions: [
      'Why is HDLC considered proprietary on Cisco?',
      'Difference between HDLC and PPP?',
      'When would you choose HDLC over PPP?'
    ]
  };
}

module.exports = { hdlcCommands };
