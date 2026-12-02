import { request } from "./client";
import type { MeetupStatus, PaginatedResult } from "./types";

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
