export interface UserPreferences {
  userId: string;
  province: string;
  district?: string;
  crops: string[];
  alertPreferences: {
    frost: boolean;
    drought: boolean;
    flood: boolean;
    heatwave: boolean;
    storm: boolean;
    pest: boolean;
  };
  phoneNumber?: string;
  smsEnabled: boolean;
  emailEnabled: boolean;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}