function fortiDynamicNatCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'FortiGate Dynamic NAT Troubleshooting (IP Pool)',
      checklist: [
        'Verify IP Pool is created and has free addresses',
        'Confirm firewall policy uses NAT with IP Pool enabled',
        'Check correct outgoing interface in policy',
        'Verify route to Internet exists',
        'Check session table: diagnose sys session list',
        'Check NAT debug: diagnose debug flow'
      ]
    };
  }

  return {
    summary: 'FortiGate Dynamic NAT (IP Pool)',
    gui: [
      'Policy & Objects → IP Pools → Create New',
      'Define Start IP and End IP',
      'Policy & Objects → Firewall Policy',
      'Enable NAT and select IP Pool'
    ],
    cli: [
      'config firewall ippool',
      'edit "DYNAMIC_POOL"',
      'set startip <public-ip-start>',
      'set endip <public-ip-end>',
      'next',
      'end',
      '',
      'config firewall policy',
      'edit <policy-id>',
      'set nat enable',
      'set ippool enable',
      'set poolname "DYNAMIC_POOL"',
      'next',
      'end'
    ],
    commonMistakes: [
      'Forgetting to enable ippool in firewall policy',
      'Wrong outgoing interface selected',
      'IP pool overlapping with interface IP',
      'No default route'
    ]
  };
}

module.exports = { fortiDynamicNatCommands };
