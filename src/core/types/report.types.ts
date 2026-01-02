export type ReportType = 'users' | 'orders' | 'revenue' | 'activity' | 'custom';
export type ExportFormat = 'pdf' | 'csv' | 'excel';

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  fields: string[];
  filters: Record<string, any>;
  groupBy?: string[];
  sortBy?: { field: string; order: 'asc' | 'desc' };
  createdBy: string;
  createdAt: Date;
  isPublic: boolean;
}

export interface CreateReportTemplateRequest {
  name: string;
  description: string;
  type: ReportType;
  fields: string[];
  filters: Record<string, any>;
  groupBy?: string[];
  sortBy?: { field: string; order: 'asc' | 'desc' };
  isPublic: boolean;
}

export interface GenerateReportRequest {
  templateId?: string;
  type: ReportType;
  dateFrom: Date;
  dateTo: Date;
  filters?: Record<string, any>;
  format: ExportFormat;
}

export interface ReportData {
  headers: string[];
  rows: any[][];
  summary?: Record<string, any>;
  generatedAt: Date;
}

export interface SavedReport {
  id: string;
  name: string;
  type: ReportType;
  format: ExportFormat;
  fileUrl: string;
  fileSize: number;
  generatedBy: string;
  generatedAt: Date;
  expiresAt?: Date;
}
