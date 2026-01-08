/**
 * Zone-Based Firewall (ZBF)
 * CCNP / CCIE aligned
 * Concept + Base Configuration
 */

function zoneBasedFirewallCommands() {
  return {
    summary: 'Zone-Based Firewall (ZBF) – Stateful Firewall Architecture',

    explanation: [
      'Zone-Based Firewall replaces interface-based ACLs with zone-based security.',
      'Traffic is allowed or denied based on source zone → destination zone.',
      'By default, traffic between zones is DENIED unless explicitly allowed.',
      'Traffic within the same zone is PERMITTED by default.',
      'ZBF provides stateful inspection unlike traditional ACLs.'
    ],

    components: [
      'Security Zones – Logical grouping of interfaces',
      'Zone-Pairs – Define traffic direction between zones',
      'Class-Maps – Match traffic (protocols)',
      'Policy-Maps – Define actions (inspect / pass / drop)',
      'Service-Policy – Applied to zone-pair'
    ],

    baseConfiguration: [
      'zone security INSIDE',
      'zone security OUTSIDE',
      'interface GigabitEthernet0/0',
      ' zone-member security INSIDE',
      'interface GigabitEthernet0/1',
      ' zone-member security OUTSIDE',
      '',
      'class-map type inspect match-any ALLOW-TRAFFIC',
      ' match protocol tcp',
      ' match protocol udp',
      ' match protocol icmp',
      '',
      'policy-map type inspect INSIDE-TO-OUTSIDE',
      ' class type inspect ALLOW-TRAFFIC',
      '  inspect',
      '',
      'zone-pair security ZP-IN-OUT source INSIDE destination OUTSIDE',
      ' service-policy type inspect INSIDE-TO-OUTSIDE'
    ],

    comparisonWithACL: [
      'ACL → Stateless, interface-based',
      'ZBF → Stateful, zone-based',
      'ACL permits return traffic explicitly',
      'ZBF allows return traffic automatically (stateful)'
    ],

    fortiGateEquivalent: {
      gui: 'Policy & Objects → Firewall Policy',
      cli: [
        'config firewall policy',
        ' set srcintf "inside"',
        ' set dstintf "outside"',
        ' set action accept',
        ' set service ALL',
        ' set schedule always',
        'end'
      ],
      commonMistakes: [
        'Forgetting to create zone-pair',
        'Not applying service-policy',
        'Expecting traffic to pass without inspect',
        'Comparing ZBF behavior directly with ACLs'
      ]
    }
  };
}

module.exports = { zoneBasedFirewallCommands };
