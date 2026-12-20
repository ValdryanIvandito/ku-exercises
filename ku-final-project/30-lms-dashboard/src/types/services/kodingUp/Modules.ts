import type { LiveSessionWithRecording } from "./LiveSessions";

export type ModuleType = "video";
export type VideoModuleSource = "youtube_url" | "live_session";

export interface Modules {
  courseSectionId: string;
  type: ModuleType;
  title: string;
  description: string;
  position: number;
  source: VideoModuleSource;
  assetUrl: string | null;
  duration: number | null;
  isPreparing: boolean;
  liveSession?: LiveSessionWithRecording;
  createdAt: string;
  updatedAt: string;
}

export interface ModuleParams {
  courseId: string;
  sectionPosition: number;
}

export interface ModuleParamsWithPosition extends ModuleParams {
  modulePosition: number;
}

export interface GetListModulesParams extends ModuleParams {
  offset?: number;
  limit?: number;
}

export interface CreateModuleParams extends ModuleParams {
  title: string;
  description: string;
  type: ModuleType;
  source: VideoModuleSource;
  assetUrl?: string;
  liveSessionId?: string;
}

export interface UpdateModuleParams extends ModuleParamsWithPosition {
  title?: string;
  description?: string;
  source?: VideoModuleSource;
  assetUrl?: string;
  liveSessionId?: string;
}

export interface MoveModuleParams extends ModuleParamsWithPosition {
  position: number;
}
