import type { AuditLog, PaginatedResponse, ApiResponse } from '../../core/types';
import { mockAuditLogs } from '../../data/mock';
import { sleep } from '../../core/utils';

interface AuditFilters {
  search?: string;
  userId?: string;
  module?: string;
  action?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

class AuditService {
  async getAuditLogs(page: number = 1, pageSize: number = 10, filters?: AuditFilters): Promise<ApiResponse<PaginatedResponse<AuditLog>>> {
    await sleep(600);

    let filtered = [...mockAuditLogs];

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(a =>
        a.userName.toLowerCase().includes(search) ||
        a.action.toLowerCase().includes(search) ||
        a.module.toLowerCase().includes(search)
      );
    }

    if (filters?.userId) {
      filtered = filtered.filter(a => a.userId === filters.userId);
    }

    if (filters?.module) {
      filtered = filtered.filter(a => a.module === filters.module);
    }

    if (filters?.action) {
      filtered = filtered.filter(a => a.action === filters.action);
    }

    if (filters?.dateFrom) {
      filtered = filtered.filter(a => new Date(a.timestamp) >= filters.dateFrom!);
    }

    if (filters?.dateTo) {
      filtered = filtered.filter(a => new Date(a.timestamp) <= filters.dateTo!);
    }

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return {
      success: true,
      data: {
        data,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async getAuditLog(id: string): Promise<ApiResponse<AuditLog>> {
    await sleep(400);

    const log = mockAuditLogs.find(a => a.id === id);

    if (!log) {
      return {
        success: false,
        data: {} as AuditLog,
        message: 'Audit log not found',
      };
    }

    return {
      success: true,
      data: log,
    };
  }
}

export const auditService = new AuditService();
