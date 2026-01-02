export interface CompanyProfile {
  name: string;
  logo?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  zipCode: string;
  website?: string;
  taxId?: string;
  description?: string;
}

export interface SystemSettings {
  siteName: string;
  siteUrl: string;
  adminEmail: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  defaultLanguage: string;
  maintenanceMode: boolean;
  allowRegistration: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
}

export interface ThemeSettings {
  mode: 'light' | 'dark';
  primaryColor: string;
  sidebarCollapsed: boolean;
  compactMode: boolean;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  notifyOnNewUser: boolean;
  notifyOnNewOrder: boolean;
  notifyOnOrderStatusChange: boolean;
  notifyOnComment: boolean;
}

export interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireLowercase: boolean;
  passwordRequireNumbers: boolean;
  passwordRequireSpecialChars: boolean;
  maxLoginAttempts: number;
  lockoutDuration: number;
}

export interface FeatureFlag {
  id: string;
  name: string;
  code: string;
  description: string;
  enabled: boolean;
  environment?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateFeatureFlagRequest {
  enabled: boolean;
}
