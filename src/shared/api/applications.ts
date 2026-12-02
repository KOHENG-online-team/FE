import { request } from "./client";
import type { Meetup } from "./meetups";
import type { ApplicationStatus, PublicUser } from "./types";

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
