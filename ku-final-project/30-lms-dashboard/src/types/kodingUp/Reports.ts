export type ReportType = "english_placement";

export interface ReportBase {
  id: string;
  studentId: string;
  type: ReportType;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReportEnglishPlacement extends ReportBase {
  mcqScore: number;
  writingScore: number;
}

export interface ReportParam {
  reportId: string;
}

export interface GetReportsListParams {
  organizationId?: string;
  studentId?: string;
  type?: ReportType;
  published?: boolean;
  offset?: number;
  limit?: number;
}

export interface CreateReportParams {
  type: ReportType;
  studentId: number;
  mcqScore: number;
  writingScore: number;
}

export interface UpdateReportParams extends ReportParam {
  studentId?: number;
  mcqScore?: number;
  writingScore?: number;
  published?: boolean;
}
