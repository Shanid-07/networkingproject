/**
 * FortiGate GUI – High Availability (Active-Passive)
 * Phase E – GUI Engine
 */

function fortiGateGuiHA(intent) {
  if (intent.domain !== 'fortigate') return null;
  if (intent.topic !== 'HA') return null;

  return {
    vendor: 'fortigate',

    summary: 'FortiGate GUI – High Availability (Active-Passive) Configuration',

    fortigate_gui: [
      'Log in to **Primary FortiGate**',
      'Go to **System → HA**',
      'Enable **High Availability**',
      '',
      '**HA Mode**',
      'Set **Mode** → Active-Passive',
      'Set **Group Name** → <HA_GROUP_NAME>',
      'Set **Group ID** → <HA_GROUP_ID>',
      'Set **Password** → <HA_PASSWORD>',
      '',
      '**Heartbeat Interfaces**',
      'Select **HA Interface 1** → <HA_PORT1>',
      'Select **HA Interface 2** → <HA_PORT2> (recommended)',
      '',
      '**Override & Priority**',
      'Enable **Override** (optional)',
      'Set **Device Priority** → Higher value = Primary',
      '',
      '**Session Sync**',
      'Enable **Session Pickup**',
      'Enable **Configuration Sync**',
      '',
      'Click **OK**',
      '',
      '**Secondary FortiGate**',
      'Factory reset secondary unit',
      'Connect HA interfaces',
      'Power on – it will auto-join the cluster',
      '',
      '**Verification**',
      'Go to **System → HA Status**',
      'Confirm one unit is **Master**, other is **Slave**'
    ],

    common_mistakes: [
      'HA interfaces connected through switch',
      'Group ID mismatch',
      'HA password mismatch',
      'Different FortiOS versions',
      'Override enabled incorrectly',
      'No session pickup enabled'
    ]
  };
}

module.exports = { fortiGateGuiHA };
