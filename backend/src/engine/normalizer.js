/**
 * Output Normalization Engine
 * Enterprise-grade response formatter
 * Used by ALL command engines
 */

function normalizeResponse({ intent, payload = {} }) {
  return {
    meta: {
      domain: intent?.domain || 'unknown',
      topic: intent?.topic || 'unknown',
      vendor: payload?.vendor || 'generic',
      mode: intent?.mode || 'unknown'
    },

    summary: payload?.summary ||
  (intent.mode === 'TROUBLESHOOTING'
    ? 'TAC-Style Troubleshooting Decision Tree'
    : ''),
    
    theory: payload?.theory || [],

    packet_flow: payload?.packet_flow || [],

    config: {
      cisco: payload?.cisco || [],
      fortigate_cli: payload?.fortigate_cli || [],
      fortigate_gui: payload?.fortigate_gui || []
    },

    syntax_required: payload?.syntax_required || [],

    verification: payload?.verification || [],

    troubleshooting: payload?.troubleshooting || [],

    common_mistakes: payload?.common_mistakes || [],

    interview_questions: payload?.interview_questions || [],

    // ✅ Decision Tree support
    decision_tree: payload?.decision_tree || null
  };
}

module.exports = { normalizeResponse };
