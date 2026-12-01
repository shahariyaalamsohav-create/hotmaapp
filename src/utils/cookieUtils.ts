/**
 * Utility functions for Cookie parsing, Facebook UID extraction,
 * proxy string validation, and locale handling.
 */

export interface ParsedCookie {
  name: string;
  value: string;
  domain?: string;
  path?: string;
  expires?: string;
}

export interface ProxyConfig {
  host: string;
  port: number;
  username?: string;
  password?: string;
  protocol: 'http' | 'https' | 'socks5';
  enabled: boolean;
}

export interface FbAccountLiveStatus {
  uid: string;
  isLive: boolean;
  statusText: 'LIVE' | 'CHECKPOINT' | 'DEAD' | 'UNKNOWN';
  name?: string;
  avatarUrl?: string;
  checkedAt: string;
}

/**
 * Parses a cookie string or JSON export into key-value pairs.
 */
export function parseCookies(rawInput: string): Record<string, string> {
  const trimmed = rawInput.trim();
  if (!trimmed) return {};

  // Check if JSON array format (e.g. exported from EditThisCookie / Cookie-Editor)
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    try {
      const parsedJson = JSON.parse(trimmed);
      if (Array.isArray(parsedJson)) {
        const result: Record<string, string> = {};
        for (const item of parsedJson) {
          if (item && typeof item === 'object') {
            const key = item.name || item.key;
            const val = item.value;
            if (key !== undefined && val !== undefined) {
              result[String(key).trim()] = String(val).trim();
            }
          }
        }
        return result;
      }
    } catch {
      // Fallback to text parsing
    }
  }

  // Check if JSON object format
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsedObj = JSON.parse(trimmed);
      const result: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsedObj)) {
        result[k.trim()] = String(v).trim();
      }
      return result;
    } catch {
      // Fallback to text parsing
    }
  }

  // Standard semi-colon or newline separated string (e.g. c_user=1000...; xs=...; datr=...)
  const result: Record<string, string> = {};
  const segments = trimmed.split(/[\r\n;]+/);

  for (const seg of segments) {
    const item = seg.trim();
    if (!item) continue;

    // Check for Netscape format (tab-separated: domain, flag, path, secure, expiration, name, value)
    if (item.includes('\t')) {
      const parts = item.split('\t');
      if (parts.length >= 7) {
        const name = parts[5].trim();
        const value = parts[6].trim();
        if (name) {
          result[name] = value;
          continue;
        }
      }
    }

    const eqIdx = item.indexOf('=');
    if (eqIdx > 0) {
      const key = item.substring(0, eqIdx).trim();
      const val = item.substring(eqIdx + 1).trim();
      if (key) {
        result[key] = val;
      }
    }
  }

  return result;
}

/**
 * Converts a key-value record back to standard cookie string.
 */
export function stringifyCookies(cookies: Record<string, string>): string {
  return Object.entries(cookies)
    .filter(([k]) => Boolean(k.trim()))
    .map(([k, v]) => `${k.trim()}=${v.trim()}`)
    .join('; ');
}

/**
 * Extracts Facebook UID (c_user) from cookies or raw text.
 */
export function extractUidFromCookie(cookieInput: string | Record<string, string>): string | null {
  if (typeof cookieInput === 'object' && cookieInput !== null) {
    if (cookieInput.c_user && /^\d+$/.test(cookieInput.c_user)) {
      return cookieInput.c_user;
    }
    if (cookieInput.uid && /^\d+$/.test(cookieInput.uid)) {
      return cookieInput.uid;
    }
    return null;
  }

  const cookies = parseCookies(cookieInput);
  if (cookies.c_user && /^\d+$/.test(cookies.c_user)) {
    return cookies.c_user;
  }
  if (cookies.uid && /^\d+$/.test(cookies.uid)) {
    return cookies.uid;
  }

  // Regex fallback for c_user=1000xxxx in raw text
  const match = cookieInput.match(/c_user[:=\s]+"?(\d{6,})"?/i);
  if (match && match[1]) {
    return match[1];
  }

  // Direct numeric UID match if input is just the UID
  const trimmed = cookieInput.trim();
  if (/^\d{8,20}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

/**
 * Validates whether a cookie string contains critical Facebook session tokens.
 */
export function validateFacebookCookie(cookieInput: string): {
  isValid: boolean;
  uid: string | null;
  presentKeys: string[];
  missingKeys: string[];
} {
  const cookies = parseCookies(cookieInput);
  const keys = Object.keys(cookies);
  const uid = extractUidFromCookie(cookies);

  const keyCheck = ['c_user', 'xs', 'datr'];
  const presentKeys = keyCheck.filter((k) => k in cookies && Boolean(cookies[k]));
  const missingKeys = keyCheck.filter((k) => !(k in cookies));

  // A valid cookie string for FB login must at least contain c_user and xs
  const isValid = Boolean(cookies.c_user && cookies.xs);

  return {
    isValid,
    uid,
    presentKeys,
    missingKeys,
  };
}

/**
 * Parses proxy string in formats:
 * - ip:port
 * - ip:port:user:pass
 * - user:pass@host:port
 * - http://user:pass@host:port
 */
export function parseProxyString(proxyStr: string): ProxyConfig | null {
  const trimmed = proxyStr.trim();
  if (!trimmed) return null;

  try {
    // If it starts with protocol or contains @
    if (trimmed.includes('://')) {
      const url = new URL(trimmed);
      const port = Number(url.port) || (url.protocol === 'https:' ? 443 : 80);
      return {
        host: url.hostname,
        port,
        username: url.username ? decodeURIComponent(url.username) : undefined,
        password: url.password ? decodeURIComponent(url.password) : undefined,
        protocol: url.protocol.replace(':', '') as 'http' | 'https' | 'socks5',
        enabled: true,
      };
    }

    if (trimmed.includes('@')) {
      const [auth, hostPort] = trimmed.split('@');
      const [user, pass] = auth.split(':');
      const [host, portStr] = hostPort.split(':');
      const port = parseInt(portStr, 10);
      if (!host || isNaN(port)) return null;

      return {
        host: host.trim(),
        port,
        username: user?.trim(),
        password: pass?.trim(),
        protocol: 'http',
        enabled: true,
      };
    }

    // Colon separated: host:port:user:pass OR host:port
    const parts = trimmed.split(':');
    if (parts.length >= 2) {
      const host = parts[0].trim();
      const port = parseInt(parts[1].trim(), 10);
      if (!host || isNaN(port)) return null;

      const username = parts[2] ? parts[2].trim() : undefined;
      const password = parts[3] ? parts[3].trim() : undefined;

      return {
        host,
        port,
        username,
        password,
        protocol: 'http',
        enabled: true,
      };
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Supported Facebook Languages
 */
export interface FbLanguage {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  localeParam: string;
}

export const FB_LANGUAGES: FbLanguage[] = [
  { code: 'en_US', name: 'English (US)', nativeName: 'English (US)', flag: '🇺🇸', localeParam: 'en_US' },
  { code: 'bn_IN', name: 'Bengali (India)', nativeName: 'বাংলা (ভারত)', flag: '🇮🇳', localeParam: 'bn_IN' },
  { code: 'bn_BD', name: 'Bengali (Bangladesh)', nativeName: 'বাংলা (বাংলাদেশ)', flag: '🇧🇩', localeParam: 'bn_BD' },
  { code: 'hi_IN', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', localeParam: 'hi_IN' },
  { code: 'ar_AR', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', localeParam: 'ar_AR' },
  { code: 'es_LA', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', localeParam: 'es_LA' },
  { code: 'pt_BR', name: 'Portuguese (Brazil)', nativeName: 'Português (Brasil)', flag: '🇧🇷', localeParam: 'pt_BR' },
  { code: 'fr_FR', name: 'French', nativeName: 'Français', flag: '🇫🇷', localeParam: 'fr_FR' },
  { code: 'ur_PK', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', localeParam: 'ur_PK' },
  { code: 'id_ID', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', localeParam: 'id_ID' },
];

/**
 * Injects locale parameter or updates URL for Facebook language change.
 */
export function applyFbLanguageToUrl(targetUrl: string, localeCode: string): string {
  try {
    const url = new URL(targetUrl);
    url.searchParams.set('locale', localeCode);
    return url.toString();
  } catch {
    return targetUrl;
  }
}

/**
 * Safely copies text to clipboard with browser permission fallback.
 */
export async function safeCopyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback for headless or non-HTTPS environments
  }

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
}
