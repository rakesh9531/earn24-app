import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeModules, Platform } from 'react-native';

const PENDING_REFERRAL_KEY = '@earn24_pending_referral_code';
const INSTALL_REFERRER_CHECKED_KEY = '@earn24_install_referrer_checked';
const REFERRAL_SHARE_BASE_URL = 'https://newapi.earn24.in/ref';

const sanitizeCode = (value) => {
  if (!value || typeof value !== 'string') return '';
  return value.trim().replace(/[^a-zA-Z0-9_.-]/g, '');
};

/**
 * Extracts a referral code from a deep link URL, path, or Play Install Referrer string.
 * Supports:
 * - https://newapi.earn24.in/ref/CODE
 * - https://newapi.earn24.in/invite/CODE
 * - earn24://signup?ref=CODE
 * - ref=CODE / ref%3DCODE / referral_code=CODE / utm_content=CODE
 */
export const extractReferralCodeFromString = (rawInput) => {
  if (!rawInput || typeof rawInput !== 'string') return '';

  let decoded = rawInput.trim();
  try {
    // Decode up to twice in case Play Store passes double-encoded referrer params
    decoded = decodeURIComponent(decoded);
    if (decoded.includes('%3D') || decoded.includes('%26')) {
      decoded = decodeURIComponent(decoded);
    }
  } catch (_) {
    // Keep original trimmed string on malformed URI sequences
  }

  // 1. Query string parameters (URL or Play Install Referrer key=value pairs)
  const queryMatch = decoded.match(/(?:^|[?&#])(?:ref|referral_code|referralCode|code|utm_content)=([^&#\s]+)/i);
  if (queryMatch && queryMatch[1]) {
    const candidate = sanitizeCode(queryMatch[1]);
    if (candidate && candidate.toLowerCase() !== 'organic') {
      return candidate;
    }
  }

  // 2. Path segment (/ref/CODE, /invite/CODE, /share/referral/CODE)
  const pathMatch = decoded.match(/(?:^|\/)(?:ref|invite|share\/referral)\/([^/?#\s]+)/i);
  if (pathMatch && pathMatch[1]) {
    return sanitizeCode(pathMatch[1]);
  }

  return '';
};

export const buildReferralShareUrl = (referralCode) => {
  const clean = sanitizeCode(referralCode);
  return clean
    ? `${REFERRAL_SHARE_BASE_URL}/${encodeURIComponent(clean)}`
    : 'https://play.google.com/store/apps/details?id=com.earn24.app';
};

export const savePendingReferralCode = async (code) => {
  const clean = sanitizeCode(code);
  if (!clean) return '';
  try {
    await AsyncStorage.setItem(PENDING_REFERRAL_KEY, clean);
  } catch (e) {
    console.warn('[ReferralService] Failed to save pending referral code:', e?.message);
  }
  return clean;
};

export const getPendingReferralCode = async () => {
  try {
    const stored = await AsyncStorage.getItem(PENDING_REFERRAL_KEY);
    return sanitizeCode(stored || '');
  } catch (e) {
    console.warn('[ReferralService] Failed to read pending referral code:', e?.message);
    return '';
  }
};

export const clearPendingReferralCode = async () => {
  try {
    await AsyncStorage.removeItem(PENDING_REFERRAL_KEY);
  } catch (e) {
    console.warn('[ReferralService] Failed to clear pending referral code:', e?.message);
  }
};

/**
 * Reads Google Play Install Referrer API once on fresh app install
 * and stores any deferred referral code for SignUp auto-fill.
 */
export const capturePlayInstallReferrer = async () => {
  if (Platform.OS !== 'android') return '';
  try {
    const alreadyChecked = await AsyncStorage.getItem(INSTALL_REFERRER_CHECKED_KEY);
    if (alreadyChecked === '1') {
      return await getPendingReferralCode();
    }

    const nativeModule = NativeModules.PlayInstallReferrer;
    if (!nativeModule || typeof nativeModule.getInstallReferrer !== 'function') {
      return '';
    }

    const res = await nativeModule.getInstallReferrer();
    if (!res?.error) {
      await AsyncStorage.setItem(INSTALL_REFERRAL_CHECKED_KEY, '1');
    }

    const code = extractReferralCodeFromString(res?.installReferrer || '');
    if (code) {
      await savePendingReferralCode(code);
      return code;
    }
  } catch (e) {
    console.warn('[ReferralService] Install referrer check warning:', e?.message);
  }
  return '';
};
