function fortiStaticNat() {
  return {
    summary: 'FortiGate Static NAT (VIP – Virtual IP)',

    gui: [
      'Policy & Objects → Virtual IPs',
      'Create VIP mapping Public IP → Private IP'
    ],

    cli: [
      'config firewall vip',
      '  edit "WEB-SERVER-VIP"',
      '    set extip <public-ip>',
      '    set mappedip <private-ip>',
      '    set extintf "wan1"',
      '  next',
      'end'
    ],

    policy_note: [
      'VIP alone does NOT allow traffic',
      'Firewall policy must reference this VIP as destination'
    ],

    common_mistakes: [
      'VIP created but not used in policy',
      'Wrong interface selected',
      'NAT enabled again in policy'
    ]
  };
}

module.exports = { fortiStaticNat };
