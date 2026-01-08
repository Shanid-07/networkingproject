/**
 * Switching Decision Tree – TAC Style
 * VLAN, TRUNK, DTP, STP, ETHERCHANNEL, SVI, ROAS
 */

module.exports = function switchingDecisionTree(intent) {
  const topic = intent.topic;

  switch (topic) {

    case 'VLAN':
      return {
        decision: 'VLAN_CHECKS',
        steps: [
          'Is the VLAN created? (show vlan brief)',
          'Is the access port in the correct VLAN?',
          'Is the port administratively up?',
          'Is the VLAN allowed on the trunk?',
          'Is the MAC learned in the VLAN?'
        ]
      };

    case 'TRUNK':
      return {
        decision: 'TRUNK_CHECKS',
        steps: [
          'Is trunk mode configured on both sides?',
          'Is dot1q encapsulation used?',
          'Is the VLAN allowed on the trunk?',
          'Is native VLAN matching?',
          'Is DTP causing negotiation issues?'
        ]
      };

    case 'DTP':
      return {
        decision: 'DTP_CHECKS',
        steps: [
          'Is DTP enabled or disabled intentionally?',
          'Does the neighbor support DTP?',
          'Is trunk mode forced?',
          'Is switchport nonegotiate used?'
        ]
      };

    case 'STP':
      return {
        decision: 'STP_CHECKS',
        steps: [
          'Who is the root bridge?',
          'Is the correct port blocked?',
          'Any BPDU guard violations?',
          'Is PortFast misconfigured?',
          'Is STP mode consistent?'
        ]
      };

    case 'ETHERCHANNEL':
      return {
        decision: 'ETHERCHANNEL_CHECKS',
        steps: [
          'Are speed and duplex identical?',
          'Is the same protocol used (LACP/PAgP)?',
          'Is channel-group number consistent?',
          'Is the port-channel up?',
          'Are VLANs consistent across links?'
        ]
      };

    case 'SVI':
      return {
        decision: 'SVI_CHECKS',
        steps: [
          'Is the VLAN active?',
          'Is at least one port up in the VLAN?',
          'Is the SVI interface up?',
          'Is IP routing enabled?',
          'Is there a return route?'
        ]
      };

    case 'ROAS':
      return {
        decision: 'ROAS_CHECKS',
        steps: [
          'Is the switch port a trunk?',
          'Are subinterfaces created?',
          'Is dot1q encapsulation correct?',
          'Is the gateway IP correct?',
          'Is the VLAN allowed on the trunk?'
        ]
      };

    default:
      return {
        decision: 'SWITCHING_GENERIC',
        steps: [
          'Check interface status',
          'Check VLAN database',
          'Check trunk configuration',
          'Check logs'
        ]
      };
  }
};
