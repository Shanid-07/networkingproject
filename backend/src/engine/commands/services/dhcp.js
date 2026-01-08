/**
 * DHCP – Server, Relay, Snooping
 * CCNP / CCIE aligned
 */

function dhcpCommands(input, mode) {

  if (mode === 'TROUBLESHOOTING') {
    return {
      summary: 'DHCP Troubleshooting – Address Assignment Issues',
      checklist: [
        'Verify DHCP pool: show ip dhcp pool',
        'Check bindings: show ip dhcp binding',
        'Verify excluded addresses',
        'Check interface up/up',
        'Verify ip helper-address on SVI/ROAS',
        'Check DHCP snooping',
        'Verify no rogue DHCP server'
      ],
      common_issues: [
        'Missing ip helper-address',
        'Pool exhausted',
        'DHCP snooping blocking offers',
        'Wrong default gateway',
        'Interface down'
      ]
    };
  }

  return {
    summary: 'DHCP – Dynamic Host Configuration Protocol',
    commands: {
      cisco_ios: `
! EXCLUDE ADDRESSES
ip dhcp excluded-address 192.168.10.1 192.168.10.10

! DHCP POOL
ip dhcp pool VLAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8

! DHCP RELAY (IF NEEDED)
interface vlan 10
 ip helper-address 192.168.1.100

! DHCP SNOOPING
ip dhcp snooping
ip dhcp snooping vlan 10
`
    }
  };
}

module.exports = { dhcpCommands };
