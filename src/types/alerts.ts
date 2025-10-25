export type AlertSeverity = 'info' | 'warning' | 'danger';

export interface Alert {
  id: string;
  type: 'frost' | 'drought' | 'flood' | 'heatwave' | 'storm' | 'pest';
  severity: AlertSeverity;
  title: string;
  description: string;
  actionItems: string[];
  affectedCrops: string[];
  validFrom: Date;
  validUntil: Date;
  province: string;
  dismissed: boolean;
}