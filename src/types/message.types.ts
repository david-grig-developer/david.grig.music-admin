export interface IMessage {
  _id: string;
  email: string;
  name: string;
  body: string;
  createdAt: string;
}

export type MessagesQuerySortBy = "createdAt" | "email" | "name";
