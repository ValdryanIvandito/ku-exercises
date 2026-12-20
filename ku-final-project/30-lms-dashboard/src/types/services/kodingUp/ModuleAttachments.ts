// export type TextType = "text/plain" | "text/html" | "text/css" | "text/csv";
// export type ImageType =
//   "image/png" | "image/jpeg" | "image/gif" | "image/svg+xml";
// export type VideoType = "video/mp4" | "video/webm" | "video/ogg";
// export type AudioType = "audio/mpeg" | "audio/ogg" | "audio/wav";
// export type FileType = TextType | ImageType | VideoType | AudioType;

export interface ModuleAttachments {
  id: string;
  moduleId: string;
  name: string;
  fileType: string;
  fileUrl: string;
  fileSize: number;
  createdAt: string;
  updatedAt: string;
}

export interface ModuleAttachmentParams {
  courseId: string;
  sectionPosition: number;
  modulePosition: number;
}

export interface ModuleAttachmentWithIdParams extends ModuleAttachmentParams {
  attachmentId: string;
}

export interface GetListModuleAttachmentsParams extends ModuleAttachmentParams {
  offset?: number;
  limit?: number;
}

export interface CreateModuleAttachmentParams extends ModuleAttachmentParams {
  googleDriveUrl: string;
}

export interface UpdateModuleAttachmentParams extends ModuleAttachmentWithIdParams {
  googleDriveUrl: string;
}
