function runDecisionTree(intent) {
  switch (intent.domain) {

    case 'routing':
      return require('./routing')(intent);

    case 'nat':
      return require('./nat')(intent);

    case 'wan':
      return require('./wan')(intent);

    case 'security':
      return require('./security')(intent);

    case 'switching':
      return require('./switching')(intent);

    default:
      return {
        decision: 'GENERIC_CHECKS',
        steps: [
          'Check interface status',
          'Verify routing table',
          'Check ACL / policy',
          'Check logs'
        ]
      };
  }
}

module.exports = { runDecisionTree };
