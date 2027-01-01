// 기기 지역 코드 읽기 — 언어가 아니라 '지역' 설정을 먼저 본다(지역 한국·언어 영어인 사용자도 KR).
// iOS: AppleLocale('en_KR' 꼴, 지역 설정), Android: 기기 언어(앱별 언어를 뺀 것 — I18nManager 로캘은 앱 언어만 바꿔도 따라 바뀐다), 없으면 I18nManager 로캘.
// 없으면 언어 태그(deviceTags)·Intl 로캘에서 뽑고, 그래도 없으면 null(시즌은 크리스마스·신년만).
import { I18nManager, NativeModules, Platform, Settings } from 'react-native';
import { deviceTags } from './i18n/device';
import { regionOf } from './regionCode';
import { systemLocales } from '../../modules/season-icon';

function localeIds(): string[] {
  const out: string[] = [];
  const add = (v: unknown) => { if (typeof v === 'string' && v) out.push(v); };
  if (Platform.OS === 'ios') {
    try { add(Settings.get('AppleLocale')); } catch {}
    try { add(NativeModules.SettingsManager?.settings?.AppleLocale); } catch {}
  } else {
    systemLocales().forEach(add);
    try { add(I18nManager.getConstants().localeIdentifier); } catch {}
  }
  return out;
}

export function deviceRegion(): string | null {
  let r = regionOf(localeIds());
  if (!r) try { r = regionOf(deviceTags()); } catch {}
  if (!r) try { r = regionOf([Intl.DateTimeFormat().resolvedOptions().locale]); } catch {}
  return r;
}
