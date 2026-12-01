export type CookieData = Record<string, string>;

export interface ProxySettings {
  enabled: boolean;
  host: string;
  port: number;
  username?: string;
  password?: string;
  protocol: 'http' | 'https' | 'socks5';
  country?: string;
  latency?: number;
}

export interface UserAccount {
  uid: string;
  name: string;
  avatarUrl: string;
  email?: string;
  bio?: string;
  friendsCount?: number;
  isLoggedIn: boolean;
  status: 'LIVE' | 'CHECKPOINT' | 'DEAD' | 'UNKNOWN';
}

export type ActiveModal =
  | 'SET_COOKIE'
  | 'COOKIE_LOGIN'
  | 'LIVE_CHECK'
  | 'SET_PROXY'
  | 'FB_LANGUAGE'
  | 'CLEAR_DATA'
  | null;

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}
