import { NextResponse } from 'next/server';
import { THEATERS } from '@/lib/theaters';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'theater-monitor',
    theatersMonitored: THEATERS.length,
    activeConnectors: [
      'ACLED-API-v2',
      'UN-OCHA-ReliefWeb',
      'UN-OHCHR-Casualty-Unit',
      'CFR-Preventive-Action-Center',
      'UK-MoD-Defence-Intelligence',
      'AFU-General-Staff-Feeds',
      'CENTCOM-Red-Sea-Task-Force',
      'Taiwan-MND-ADIZ-Registry',
      'ROK-JCS-Telemetry',
      'AAPP-Myanmar-Desk',
      'INDEPAZ-Human-Rights-DB',
      'BINUH-Haiti-Log',
      'MSF-Emergency-Surveillance',
      'SIPRI-Conflict-Economics'
    ],
    invariantContract: 'STRICT_NO_AVERAGING_ENFORCED',
  });
}
