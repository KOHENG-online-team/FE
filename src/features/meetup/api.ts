import { request } from "../../shared/api";
import type {
  ApplicationStatus,
  MeetupStatus,
  PaginatedResult,
  PublicUser,
} from "../../shared/api";

export interface Meetup {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  startsAt: string;
  locationName: string;
  locationAddress: string | null;
  locationGuide: string | null;
  priceAmount: number;
  currency: string;
  capacity: number;
  hostName: string;
  hostDescription: string | null;
  theme: string | null;
  status: MeetupStatus;
  studentOnly: boolean;
  isRecommended: boolean;
  isPopular: boolean;
  bankName: string | null;
  bankAccountNumber: string | null;
  bankAccountHolder: string | null;
  createdById: string | null;
  currentParticipants: number;
  isFull: boolean;
  canApply: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MeetupListQuery {
  theme?: string;
  studentOnly?: boolean;
  recommended?: boolean;
  popular?: boolean;
  onlyOpen?: boolean;
  from?: string;
  to?: string;
  status?: MeetupStatus;
  page?: number;
  limit?: number;
  [key: string]: string | number | boolean | undefined;
}

export function getMeetups(
  query: MeetupListQuery = {},
): Promise<PaginatedResult<Meetup>> {
  return request("/meetups", { query });
}

export function getMeetup(id: string): Promise<Meetup> {
  return request(`/meetups/${id}`);
}

export interface Application {
  id: string;
  userId: string;
  meetupId: string;
  depositorName: string;
  status: ApplicationStatus;
  confirmedAt: string | null;
  completedAt: string | null;
  cancelledAt: string | null;
  cancelledBy: "USER" | "ADMIN" | "HOST" | null;
  cancelReason: string | null;
  refundPercentage: number | null;
  refundAmount: number | null;
  adminMemo: string | null;
  meetup?: Meetup;
  user?: PublicUser;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationSummary {
  meetup: Pick<
    Meetup,
    | "id"
    | "title"
    | "startsAt"
    | "locationName"
    | "locationAddress"
    | "locationGuide"
    | "priceAmount"
    | "currency"
    | "capacity"
    | "currentParticipants"
  >;
  depositGuide: {
    bankName: string | null;
    bankAccountNumber: string | null;
    bankAccountHolder: string | null;
    depositorNameRequired: true;
    refundPolicy: unknown;
  };
}

export interface CreateApplicationInput {
  meetupId: string;
  depositorName: string;
}

export function getApplicationSummary(
  meetupId: string,
): Promise<ApplicationSummary> {
  return request(`/applications/meetups/${meetupId}/summary`);
}

export function createApplication(
  input: CreateApplicationInput,
): Promise<Application> {
  return request("/applications", { method: "POST", body: input });
}

export function getMyApplications(): Promise<Application[]> {
  return request("/applications/me");
}

export function getApplication(id: string): Promise<Application> {
  return request(`/applications/${id}`);
}

export function cancelApplication(
  id: string,
  reason?: string,
): Promise<Application> {
  return request(`/applications/${id}/cancel`, {
    method: "PATCH",
    body: { reason },
  });
}
