/**
 * FortiGate PAT (NAT Overload)
 * Source NAT using outgoing interface or IP Pool
 */

function fortiPatCommands(input, mode) {
  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'FortiGate PAT Troubleshooting',
      checklist: [
        'Verify firewall policy has NAT enabled',
        'Check outgoing interface selection',
        'Confirm correct source address object',
        'Verify no conflicting VIP or static NAT',
        'Check session table: diagnose sys session list',
        'Verify routing to internet'
      ]
    };
  }

  return {
    summary: 'FortiGate PAT (NAT Overload)',
    gui: [
      'Policy & Objects → Firewall Policy',
      'Edit outbound policy',
      'Enable NAT',
      'Set Outgoing Interface = WAN',
      'Use Outgoing Interface Address OR IP Pool'
    ],
    cli: [
      'config firewall policy',
      'edit <policy-id>',
      'set srcintf "LAN"',
      'set dstintf "WAN"',
      'set srcaddr "LAN_SUBNET"',
      'set dstaddr "all"',
      'set action accept',
      'set schedule "always"',
      'set service "ALL"',
      'set nat enable',
      'end'
    ],
    notes: [
      'PAT is default behavior in FortiGate when NAT is enabled',
      'No ACL concept – firewall policy controls traffic',
      'Most common mistake: NAT disabled on policy'
    ]
  };
}

module.exports = { fortiPatCommands };
