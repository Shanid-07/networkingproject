/**
 * PPP – Point-to-Point Protocol
 * Phase C – Placeholder-based Configuration
 * CONFIG + TROUBLESHOOTING
 */

function pppCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'PPP Troubleshooting – Serial Link Authentication Issues',

      troubleshooting: [
        'Verify encapsulation is PPP on both ends',
        'Check PAP/CHAP authentication mismatch',
        'Verify username/password configuration',
        'Check clock rate on DCE side',
        'Check LCP and NCP negotiation'
      ],

      verification: [
        'show interfaces serial <SERIAL_INTERFACE>',
        'show ppp all',
        'debug ppp negotiation'
      ],

      common_mistakes: [
        'PAP configured on one side, CHAP on the other',
        'Username mismatch',
        'Clock rate missing on DCE side'
      ]
    };
  }

  // CONFIG MODE
  return {
    summary: 'PPP – Point-to-Point Protocol',

    theory: [
      'PPP supports authentication (PAP and CHAP)',
      'PPP is vendor-neutral and widely used',
      'PPP negotiates link parameters dynamically'
    ],

    syntax_required: [
      { key: 'SERIAL_INTERFACE', description: 'Serial interface (e.g., Serial0/0/0)' },
      { key: 'USERNAME', description: 'PPP authentication username' },
      { key: 'PASSWORD', description: 'PPP authentication password' },
      { key: 'CLOCK_RATE', description: 'Clock rate (DCE side only)' }
    ],

    config: {
      cisco: `
username <USERNAME> password <PASSWORD>

interface <SERIAL_INTERFACE>
 encapsulation ppp
 ppp authentication chap
 clock rate <CLOCK_RATE>
 no shutdown
`
    },

    verification: [
      'show interfaces serial <SERIAL_INTERFACE>',
      'show ppp all',
      'ping <REMOTE_IP>'
    ],

    interview_questions: [
      'Difference between PAP and CHAP?',
      'Why is CHAP more secure than PAP?',
      'Why is PPP preferred over HDLC?'
    ]
  };
}

module.exports = { pppCommands };
