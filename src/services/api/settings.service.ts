import type { CompanyProfile, SystemSettings, FeatureFlag, UpdateFeatureFlagRequest, ApiResponse } from '../../core/types';
import { mockCompanyProfile, mockSystemSettings, mockFeatureFlags } from '../../data/mock';
import { sleep } from '../../core/utils';

class SettingsService {
  async getCompanyProfile(): Promise<ApiResponse<CompanyProfile>> {
    await sleep(400);

    return {
      success: true,
      data: mockCompanyProfile,
    };
  }

  async updateCompanyProfile(data: Partial<CompanyProfile>): Promise<ApiResponse<CompanyProfile>> {
    await sleep(800);

    // Update the company profile in place
    Object.assign(mockCompanyProfile, data);

    return {
      success: true,
      data: mockCompanyProfile,
      message: 'Company profile updated successfully',
    };
  }

  async getSystemSettings(): Promise<ApiResponse<SystemSettings>> {
    await sleep(400);

    return {
      success: true,
      data: mockSystemSettings,
    };
  }

  async updateSystemSettings(data: Partial<SystemSettings>): Promise<ApiResponse<SystemSettings>> {
    await sleep(800);

    // Update the system settings in place
    Object.assign(mockSystemSettings, data);

    return {
      success: true,
      data: mockSystemSettings,
      message: 'System settings updated successfully',
    };
  }

  async getFeatureFlags(): Promise<ApiResponse<FeatureFlag[]>> {
    await sleep(400);

    return {
      success: true,
      data: mockFeatureFlags,
    };
  }

  async updateFeatureFlag(id: string, request: UpdateFeatureFlagRequest): Promise<ApiResponse<FeatureFlag>> {
    await sleep(500);

    const flag = mockFeatureFlags.find(f => f.id === id);

    if (!flag) {
      return {
        success: false,
        data: {} as FeatureFlag,
        message: 'Feature flag not found',
      };
    }

    // Update the feature flag in place
    flag.enabled = request.enabled;
    flag.updatedAt = new Date();

    return {
      success: true,
      data: flag,
      message: `Feature flag ${request.enabled ? 'enabled' : 'disabled'} successfully`,
    };
  }
}

export const settingsService = new SettingsService();
