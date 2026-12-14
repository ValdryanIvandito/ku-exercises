export interface AssignmentSubmissions {
  id: string;
  studentId: string;
  assignmentId: string;
  fileUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentSubmissionParam {
  assignmentId: string;
}

export interface AssignmentSubmissionWithIdParams extends AssignmentSubmissionParam {
  submissionId: string;
}

export interface GetAssignmentSubmissionsListParams extends AssignmentSubmissionParam {
  offset?: number;
  limit?: number;
}
