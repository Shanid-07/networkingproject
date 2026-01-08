function wanDecisionTree(intent) {
  switch (intent.topic) {

    case 'HDLC':
      return {
        decision: 'HDLC_TAC_FLOW',
        steps: [
          'Is encapsulation HDLC on both ends?',
          'Is clock rate configured on DCE?',
          'Is interface up/up?',
          'Check CRC and framing errors'
        ]
      };

    case 'PPP':
      return {
        decision: 'PPP_TAC_FLOW',
        steps: [
          'Is encapsulation PPP on both ends?',
          'Is authentication (PAP/CHAP) matching?',
          'Is LCP negotiation successful?',
          'Check debug ppp negotiation'
        ]
      };

    case 'GRE':
      return {
        decision: 'GRE_TAC_FLOW',
        steps: [
          'Is tunnel source reachable?',
          'Is tunnel destination reachable?',
          'Is GRE protocol allowed?',
          'Check tunnel interface status'
        ]
      };

    case 'GRE_IPSEC':
      return {
        decision: 'GRE_OVER_IPSEC_TAC_FLOW',
        steps: [
          'Is GRE tunnel up?',
          'Is IPsec Phase 1 up?',
          'Is IPsec Phase 2 up?',
          'Check MTU and fragmentation',
          'Check crypto ACL / proxy IDs'
        ]
      };

    default:
      return {
        decision: 'GENERIC_WAN_CHECKS',
        steps: [
          'Check interface status',
          'Check routing',
          'Check encapsulation',
          'Check logs'
        ]
      };
  }
}

module.exports = wanDecisionTree;
