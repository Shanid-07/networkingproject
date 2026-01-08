function natDecisionTree(intent) {
  switch (intent.topic) {

    case 'STATIC_NAT':
      return {
        decision: 'STATIC_NAT_TAC_FLOW',
        steps: [
          'Is inside-to-outside interface correct?',
          'Is static NAT rule matched before dynamic/PAT?',
          'Is routing correct to the translated address?',
          'Is ARP resolving for the public IP?',
          'Is firewall/ACL allowing the traffic?',
          'Check NAT translation table'
        ]
      };

    case 'DYNAMIC_NAT':
      return {
        decision: 'DYNAMIC_NAT_TAC_FLOW',
        steps: [
          'Is NAT pool defined correctly?',
          'Is ACL matching inside traffic?',
          'Is NAT pool exhausted?',
          'Is correct interface marked as inside/outside?',
          'Check active translations'
        ]
      };

    case 'PAT':
      return {
        decision: 'PAT_TAC_FLOW',
        steps: [
          'Is overload enabled on correct interface?',
          'Is ACL matching internal traffic?',
          'Is default route present?',
          'Is firewall allowing return traffic?',
          'Check NAT translations and ports'
        ]
      };

    case 'NAT_ORDER':
      return {
        decision: 'NAT_ORDER_TAC_FLOW',
        steps: [
          'Verify NAT order (Static → Dynamic → PAT)',
          'Ensure correct rule priority',
          'Confirm no shadowing by earlier rules'
        ]
      };

    default:
      return {
        decision: 'GENERIC_NAT_CHECKS',
        steps: [
          'Verify inside/outside interfaces',
          'Check routing',
          'Check firewall policies',
          'Check logs'
        ]
      };
  }
}

module.exports = natDecisionTree;
