export interface Mentors {
  id: string;
  firstName: string;
  lastName: string | null;
  title: string;
  companyLogoUrl: string;
  shortDescription: string;
  longDescription: string;
  avatarUrl: string;
  createdAt: string;
  updatedAt: string;
  expertises?: string[];
}

export interface GetMentorListParams {
  offset?: number;
  limit?: number;
}

export interface CreateMentorParams {
  firstName: string;
  lastName?: string | null;
  title: string;
  companyLogoUrl: string;
  shortDescription: string;
  longDescription: string;
  avatarUrl: string;
  expertises?: string[];
}

export interface MentorParams {
  mentorId: string;
}

export interface UpdateMentorParams extends MentorParams {
  firstName?: string;
  lastName?: string | null;
  title?: string;
  companyLogoUrl?: string;
  shortDescription?: string;
  longDescription?: string;
  avatarUrl?: string;
  expertises?: string[];
}
