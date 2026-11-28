export type AnalyticsCategory =
  | "hero"
  | "audio"
  | "video"
  | "event"
  | "contacts"
  | "socials"
  | "subscriptions";

export type AnalyticsAction = "view" | "click" | "play" | "download" | "submit";

export interface ITotalMetrics {
  audio: number;
  video: number;
  contacts: number;
  events: number;
  socials: number;
  subscriptions: number;
}


export interface IAnalytics {
  targetId?: string;
  category: AnalyticsCategory;
  action: AnalyticsAction;
  ip?: string;
  date: string;
  city?: string;
  metaData?: string;
  userAgent: string;
}

export interface IPageTimeStatItem {
  page: string;
  avgTime: number;
  views: number;
}

export interface IGeoStatItem {
  name: string;
  value: number;
}

export interface IVideoStatItem {
  id: string;
  title: string;
  plays: number;
  retention: number;
}

export interface IAudioStatItem {
  id: string;
  title: string;
  plays: number;
  retention: number;
}

export interface ISocialStatItem {
  id: string;
  name: string;
  clicks: number;
}

export interface IAnalyticsStatItem {
  date: string;
  category: AnalyticsCategory;
  count: number;
}

export interface ISubscriptionStatItem {
  email: string;
  count: number;
}

export interface IDashboardResponse {
  chartData: IAnalyticsStatItem[];
  geoStats: IGeoStatItem[];
  videoStats: IVideoStatItem[];
  audioStats: IAudioStatItem[];
  socialStats: ISocialStatItem[];
  pageTimeStats: IPageTimeStatItem[];
  subscriptionStats: ISubscriptionStatItem[];
}

export interface IChartDataPoint {
  date: string;
  audio: number;
  video: number;
  contacts: number;
  events: number;
  socials: number;
  subscriptions: number;
  [key: string]: string | number;
}
