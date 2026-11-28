export interface ISubscription {
  _id: string;
  email: string;
  createdAt: string;
}
export type SubscriptionsQuerySortBy = "createdAt" | "email";
