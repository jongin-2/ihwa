// ⚠️ 공용 원본 — ihwa-site/app-kit/UpdatePrompt.ts. 앱 저장소에는 이 파일을 글자 그대로 복사해 둔다(고치려면 원본을 고치고 앱마다 다시 복사).
// 2026-10-14 종인님 "앱 시작시 앱마켓이랑 비교해서 업데이트 있으면 업데이트 유도하고 설정에서 버전 정보에도 업데이트 버튼 노출,
// 업데이트는 나중에와 지금 업데이트 버튼 2개", "업데이트 유도 방식은 모든 앱 동일하게 하고 앱에 따라 업데이트 미룰 수 있는 것과 무조건일 수는 있어".
//
//  · 최신 버전: App Store 공개 조회(itunes.apple.com/lookup?id=…) — 서버·키 없음. 기기 지역 스토어로 먼저, 없으면 미국 스토어.
//  · 버전 자리마다 다르게, 앱 종류마다 다르게(10-17 종인님 "일반 앱은 C 미안내·B 권장, 게임 앱은 C 권장·B도 강제", A는 둘 다 강제):
//      일반 앱(policy "app", 기본): 셋째 자리(1.4.0→1.4.1) 안내 창 없음(설정 버전 줄 `업데이트` 단추만) · 둘째 자리(1.4→1.5) 권장 · 첫째 자리 강제
//      게임(policy "game" — 서버·순위가 같은 판이어야 함): 셋째 자리 권장 · 둘째·첫째 자리 강제
//    권장은 `나중에`·`지금 업데이트`를 출시 하루 뒤부터 하루 한 번까지(Siren 기본 규칙과 같은 빈도). 앱마다 설정 파일의 `policy`로 고른다.
//  · 긴급 강제: 공용 사이트 설정 파일 `https://jongin-2.github.io/ihwa/app-config/<앱>.json`의 `minVersion`보다 낮으면 자리와 상관없이 강제 —
//    앱 출시 없이 그 숫자만 바꿔 켠다(종인님 결정 10-14 "공용 사이트 설정 파일"). 파일이 없거나 못 읽으면 일반 앱으로 본다.
//    단 스토어 최신판이 minVersion 이상일 때만 강제한다 — 받을 판이 없으면(심사 중·그 나라 스토어에 아직 없음) 막지 않는다(11-03).
//    스토어 조회가 실패하면(기기 지역에서 안 팔아 지역·미국 둘 다 빈 결과 등) 강제하지 않고, 꼭 막아야 할 때만 설정 파일에
//    `"forceEvenIfUnknown": true`를 함께 둔다(11-03 한배 짚음).
//  · 안내 창(공용 AppDialog — 앱 카드 모양 가운데 창, 10-27 종인님 "모든 앱에 넓혀"): 제목 `새 버전이 있어요`(버전 번호는 안 보임 — 11-04 종인님), 단추 `나중에`·`지금 업데이트`. 무조건이면 본문 `계속 쓰려면 업데이트가 필요해요`와
//    `지금 업데이트` 하나뿐이고, 스토어에 다녀와도 다시 뜬다.
//  · 언제: 앱을 열 때마다(처음 실행·백그라운드에서 돌아올 때) 조회한다. 강제는 열 때마다 뜨고, 권장은 하루 한 번까지 —
//    마지막으로 띄운 날은 앱이 넘긴 저장소(UpdateConfig.store)에 둔다(없으면 앱을 새로 켤 때 한 번).
//    조회 결과는 1시간 동안 기억해 돌아올 때마다 네트워크를 쓰지 않는다.
//  · 설정 버전 줄: 앱이 `useUpdateState()`의 `available`을 보고 `업데이트` 단추를 그린다(누르면 `startUpdate`).
//  · Android(11-06 종인님 "업데이트는 첫번째판부터 준비를 해놔야지"): Play엔 공개 최신판 조회가 없어 공용 네이티브 모듈 ihwa-app-update
//    (Play In-App Updates, 구글 공식)로 묻는다. Play는 새 판의 버전 이름을 주지 않으므로 중요도는 판을 올릴 때 붙이는
//    업데이트 우선순위(inAppUpdatePriority 0~5, 공식 방법)로 받는다 — 올릴 때 규칙: 셋째 자리 판 1 · 둘째 자리 3 · 첫째 자리 5.
//    그러면 위 iOS 규칙과 같게 판정한다(일반 앱 1 안내 없음·3 권장·5 강제 / 게임 1 권장·3 이상 강제). 긴급 강제는 설정 파일 `minVersionAndroid`
//    (두 플랫폼 판 번호가 따로 갈 수 있음). 판 번호(versionCode)는 공식 권고대로 1부터 올릴 때마다 +1(버전 이름과 무관).
//    `지금 업데이트`는 구글 전체 화면 업데이트(즉시형)를 띄우고, 못 띄우면 Play 스토어 앱(androidPackage)으로 보낸다.
// 앱마다 다른 값은 UpdateConfig(스토어 앱 ID·설정 파일 이름·지금 버전·언어)뿐. 문구는 아래 20개 언어를 이 파일이 들고 있다.
// 필요한 라이브러리: expo(requireOptionalNativeModule). Android 판이 있는 앱은 공용 모듈 app-kit/modules/ihwa-app-update를 modules/에 함께 복사.
import { useEffect, useRef, useState } from 'react';
import { AppState, Linking, Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo';
import { appDialog } from './AppDialog'; // 공용 원본 — 함께 복사(10-27 앱 확인 창)

// 캐시가 아직 유효한지 — 시계를 되돌려 지금이 저장 시각보다 앞이면(음수) 유효로 보지 않는다(11-13 응원석 제안, 알롱 버그 찾기 전파).
const fresh = (at: number) => { const age = Date.now() - at; return age >= 0 && age < CACHE_MS; };

export const CONFIG_SITE = 'https://jongin-2.github.io/ihwa/app-config';

export type UpdateConfig = {
  /** App Store 앱 ID(숫자) — 예: 주량체커 6815909044 */
  appStoreId: string;
  /** Android 패키지 이름(Play 링크용) — 예: com.ihwa.sameboat. Android 판이 있는 앱만 */
  androidPackage?: string;
  /** 공용 사이트 설정 파일 이름 — app-config/<configName>.json */
  configName: string;
  /** 지금 앱 버전(app.json expo.version) */
  currentVersion: string;
  /** 앱 언어 코드(없는 언어는 영어) */
  lang: string;
  /** 권장 안내를 하루 한 번으로 줄이려고 마지막으로 띄운 날을 적는 곳(앱의 AsyncStorage 등). 없으면 앱을 새로 켤 때 한 번 */
  store?: { get: (key: string) => Promise<string | null>; set: (key: string, value: string) => Promise<void> };
};

/** 새 버전이 몇째 자리에서 올랐나 — major 1.x→2.0, minor 1.4→1.5, patch 1.4.0→1.4.1 */
export type UpdateLevel = 'major' | 'minor' | 'patch';
/** 앱 종류 — 공용 사이트 설정 파일의 policy */
export type UpdatePolicy = 'app' | 'game';

export type UpdateState = {
  /** 스토어 최신 버전(못 읽었으면 null) */
  latest: string | null;
  /** 지금 버전보다 새 버전이 있다(또는 무조건 업데이트) */
  available: boolean;
  /** 나중에 없이 업데이트만 — 최소 버전보다 낮거나, 앱 종류에서 강제인 자리가 올랐다 */
  forced: boolean;
  /** 창을 띄울지 — 강제는 늘, 권장은 출시 하루 뒤부터 하루 한 번, 안내 없음 자리는 띄우지 않음(설정 단추만) */
  prompt: boolean;
  /** 오른 자리(새 버전이 없으면 null) */
  level: UpdateLevel | null;
};

type Words = { title: string; forced: string; later: string; updateNow: string; update: string };
const WORDS: Record<string, Words> = {
  'ko': { title: '새 버전이 있어요', forced: '계속 쓰려면 업데이트가 필요해요', later: '나중에', updateNow: '지금 업데이트', update: '업데이트' },
  'en': { title: 'Update Available', forced: 'Update to keep using the app', later: 'Later', updateNow: 'Update Now', update: 'Update' },
  'ja': { title: '新しいバージョンがあります', forced: '引き続き使うにはアップデートが必要です', later: 'あとで', updateNow: '今すぐアップデート', update: 'アップデート' },
  'zh-Hant': { title: '有新版本', forced: '需要更新才能繼續使用', later: '稍後', updateNow: '立即更新', update: '更新' },
  'zh-Hans': { title: '有新版本', forced: '需要更新才能继续使用', later: '稍后', updateNow: '立即更新', update: '更新' },
  'es': { title: 'Actualización disponible', forced: 'Actualiza para seguir usando la app', later: 'Más tarde', updateNow: 'Actualizar ahora', update: 'Actualizar' },
  'pt': { title: 'Atualização disponível', forced: 'Atualize para continuar usando o app', later: 'Mais tarde', updateNow: 'Atualizar agora', update: 'Atualizar' },
  'de': { title: 'Update verfügbar', forced: 'Aktualisiere, um die App weiter zu nutzen', later: 'Später', updateNow: 'Jetzt aktualisieren', update: 'Aktualisieren' },
  'fr': { title: 'Mise à jour disponible', forced: 'Mise à jour nécessaire pour continuer à utiliser l’app', later: 'Plus tard', updateNow: 'Mettre à jour', update: 'Mettre à jour' },
  'it': { title: 'Aggiornamento disponibile', forced: 'Aggiorna per continuare a usare l’app', later: 'Più tardi', updateNow: 'Aggiorna ora', update: 'Aggiorna' },
  'ru': { title: 'Доступно обновление', forced: 'Обновите, чтобы продолжить пользоваться приложением', later: 'Позже', updateNow: 'Обновить сейчас', update: 'Обновить' },
  'tr': { title: 'Güncelleme mevcut', forced: 'Kullanmaya devam etmek için güncelleme gerekli', later: 'Daha sonra', updateNow: 'Şimdi güncelle', update: 'Güncelle' },
  'id': { title: 'Pembaruan tersedia', forced: 'Perbarui untuk terus memakai aplikasi', later: 'Nanti', updateNow: 'Perbarui sekarang', update: 'Perbarui' },
  'vi': { title: 'Đã có bản cập nhật', forced: 'Cần cập nhật để tiếp tục sử dụng', later: 'Để sau', updateNow: 'Cập nhật ngay', update: 'Cập nhật' },
  'nl': { title: 'Update beschikbaar', forced: 'Werk bij om de app te blijven gebruiken', later: 'Later', updateNow: 'Nu bijwerken', update: 'Bijwerken' },
  'pl': { title: 'Dostępna aktualizacja', forced: 'Zaktualizuj, aby dalej korzystać z aplikacji', later: 'Później', updateNow: 'Aktualizuj teraz', update: 'Aktualizuj' },
  'sv': { title: 'Uppdatering finns', forced: 'Uppdatera för att fortsätta använda appen', later: 'Senare', updateNow: 'Uppdatera nu', update: 'Uppdatera' },
  'th': { title: 'มีเวอร์ชันใหม่', forced: 'ต้องอัปเดตเพื่อใช้งานต่อ', later: 'ภายหลัง', updateNow: 'อัปเดตเลย', update: 'อัปเดต' },
  'cs': { title: 'Je k dispozici aktualizace', forced: 'Aktualizujte, abyste mohli aplikaci dál používat', later: 'Později', updateNow: 'Aktualizovat teď', update: 'Aktualizovat' },
  'uk': { title: 'Доступне оновлення', forced: 'Оновіть, щоб і далі користуватися застосунком', later: 'Пізніше', updateNow: 'Оновити зараз', update: 'Оновити' },
};

export const updateWords = (lang: string): Words => WORDS[lang] ?? WORDS.en;

/** "1.10.0" > "1.9.2" — 숫자 자리별 비교. 양수면 a가 새것. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}

/** 몇째 자리가 올랐나(latest가 더 새것일 때만 의미가 있다) */
export function updateLevel(current: string, latest: string): UpdateLevel {
  const c = current.split('.').map((n) => parseInt(n, 10) || 0);
  const l = latest.split('.').map((n) => parseInt(n, 10) || 0);
  if ((l[0] ?? 0) !== (c[0] ?? 0)) return 'major';
  if ((l[1] ?? 0) !== (c[1] ?? 0)) return 'minor';
  return 'patch';
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** 조회 결과 → 상태. 순수 함수(단위 테스트 대상). releasedAt은 스토어의 그 버전 공개 시각(모르면 null — 권장을 바로 띄움). */
export function decideUpdate(
  current: string, latest: string | null, minVersion: string | null,
  policy: UpdatePolicy = 'app', releasedAt: number | null = null, now: number = Date.now(),
  forceEvenIfUnknown = false,
): UpdateState {
  const newer = !!latest && compareVersions(latest, current) > 0;
  const level = newer ? updateLevel(current, latest!) : null;
  // 스토어 최신판이 minVersion보다 낮으면(아직 심사 중이거나 그 나라 스토어에 늦게 뜸) 받을 판이 없으니 강제하지 않는다(11-03 한배 짚음).
  // 스토어 조회가 실패하면(latest null) 강제하지 않는다 — 설정 파일 forceEvenIfUnknown이 참일 때만 강제.
  const belowMin = !!minVersion && compareVersions(current, minVersion) < 0
    && (latest ? compareVersions(latest, minVersion) >= 0 : forceEvenIfUnknown);
  const forceLevels: UpdateLevel[] = policy === 'game' ? ['major', 'minor'] : ['major'];
  const recommendLevel: UpdateLevel = policy === 'game' ? 'patch' : 'minor';
  const forced = belowMin || (!!level && forceLevels.includes(level));
  const recommend = !forced && level === recommendLevel && (releasedAt === null || now - releasedAt >= DAY_MS);
  return { latest, available: forced || newer, forced, prompt: forced || recommend, level };
}

async function getJson(url: string): Promise<any | null> {
  // 8초 제한 — 망이 걸린 채 멈추면 조회가 끝나지 않아 강제 안내도 못 뜬다(11-06 알롱 전수 검토)
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 8000);
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' }, signal: ctl.signal });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function deviceRegion(): string | null {
  try {
    const m = Intl.DateTimeFormat().resolvedOptions().locale.match(/[-_]([A-Z]{2})\b/);
    return m ? m[1].toLowerCase() : null;
  } catch {
    return null;
  }
}

async function fetchLatest(appStoreId: string): Promise<{ version: string; releasedAt: number | null } | null> {
  const region = deviceRegion();
  // 애플 조회 응답은 중간 서버(Akamai)에 최대 하루 저장돼 요청 머리글 no-cache로는 못 피한다 — 출시 뒤 몇 시간 옛 버전이 와서
  // 설정 `업데이트` 단추가 안 떴다(10-22 응원석 1.0.1). 주소에 10분 단위 값을 붙여 늦어도 10분 안에 새 버전을 받는다.
  const bucket = Math.floor(Date.now() / 600000);
  for (const country of region ? [region, 'us'] : ['us']) {
    const j = await getJson(`https://itunes.apple.com/lookup?id=${appStoreId}&country=${country}&t=${bucket}`);
    const r = j?.results?.[0];
    if (typeof r?.version === 'string') {
      const t = Date.parse(r.currentVersionReleaseDate ?? '');
      return { version: r.version, releasedAt: Number.isNaN(t) ? null : t };
    }
  }
  return null;
}

const CACHE_MS = 60 * 60 * 1000;
let cache: { at: number; key: string; state: UpdateState } | null = null;

export type PlayInfo = { available: boolean; priority: number; stalenessDays: number; immediate: boolean; flexible: boolean };
type AppUpdateNative = { getInfo(): Promise<PlayInfo>; startImmediate(): Promise<boolean> };
const AU = Platform.OS === 'android' ? requireOptionalNativeModule<AppUpdateNative>('IhwaAppUpdate') : null;
const NO_UPDATE: UpdateState = { latest: null, available: false, forced: false, prompt: false, level: null };

/** Android 판정(머리말 'Android') — Play가 준 새 판 유무·우선순위와 설정 파일 minVersionAndroid로. 순수 함수(시험용) */
export function decideAndroid(current: string, info: PlayInfo | null, minVersion: string | null, policy: UpdatePolicy): UpdateState {
  if (!info?.available) return NO_UPDATE;
  const p = info.priority;
  const level: UpdateLevel = p >= 5 ? 'major' : p >= 3 ? 'minor' : 'patch';
  const belowMin = !!minVersion && compareVersions(current, minVersion) < 0;
  const forced = belowMin || (policy === 'game' ? p >= 3 : p >= 5);
  // 권장은 Play가 새 판을 안 지 하루 뒤부터(iOS '출시 하루 뒤'와 같게, 모르면 -1 → 바로)
  const recommend = !forced && (policy === 'game' ? p >= 1 : p >= 3) && (info.stalenessDays < 0 || info.stalenessDays >= 1);
  return { latest: null, available: true, forced, prompt: forced || recommend, level };
}

async function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  let t: ReturnType<typeof setTimeout> | undefined;
  const timer = new Promise<T>((r) => { t = setTimeout(() => r(fallback), ms); });
  try { return await Promise.race([p.catch(() => fallback), timer]); } finally { clearTimeout(t); }
}

export async function checkForUpdate(cfg: UpdateConfig): Promise<UpdateState> {
  if (Platform.OS === 'android') {
    const key = `android:${cfg.currentVersion}`;
    if (cache && cache.key === key && fresh(cache.at)) return cache.state;
    const [info, config] = await Promise.all([
      AU ? withTimeout<PlayInfo | null>(AU.getInfo(), 8000, null) : Promise.resolve(null),
      getJson(`${CONFIG_SITE}/${cfg.configName}.json`),
    ]);
    const min = typeof config?.minVersionAndroid === 'string' ? config.minVersionAndroid : null;
    const state = decideAndroid(cfg.currentVersion, info, min, config?.policy === 'game' ? 'game' : 'app');
    // 설정 파일까지 읽었을 때만 기억한다 — 못 읽은 채 기억하면 1시간 동안 긴급 강제(minVersionAndroid)가 안 먹는다(12-24)
    if (info && config) cache = { at: Date.now(), key, state };
    return state;
  }
  if (Platform.OS !== 'ios') return NO_UPDATE;
  const key = `${cfg.appStoreId}:${cfg.currentVersion}`;
  if (cache && cache.key === key && fresh(cache.at)) return cache.state;
  const [latest, config] = await Promise.all([
    fetchLatest(cfg.appStoreId),
    getJson(`${CONFIG_SITE}/${cfg.configName}.json`),
  ]);
  const min = typeof config?.minVersion === 'string' ? config.minVersion : null;
  const policy: UpdatePolicy = config?.policy === 'game' ? 'game' : 'app';
  const state = decideUpdate(cfg.currentVersion, latest?.version ?? null, min, policy, latest?.releasedAt ?? null,
    Date.now(), config?.forceEvenIfUnknown === true);
  // 스토어와 설정 파일을 둘 다 읽었을 때만 기억한다 — 하나라도 못 읽은 채 기억하면 1시간 동안 긴급 강제(minVersion)가 안 먹는다(12-24).
  // 못 읽었으면 다음에 앱을 열 때 다시 조회
  if (latest && config) cache = { at: Date.now(), key, state };
  return state;
}

/** App Store 앱 페이지 — 애플 표준 링크(https). 기기에서는 App Store 앱이 바로 열린다(유니버설 링크), App Store가 없는 곳(시뮬레이터)은 웹 페이지. */
/** `지금 업데이트`·설정 `업데이트` 단추 — Android는 구글 전체 화면 업데이트를 먼저, 못 띄우면 스토어 */
export async function startUpdate(cfg: UpdateConfig): Promise<void> {
  if (AU && (await AU.startImmediate().catch(() => false))) return;
  openStore(cfg.appStoreId, cfg.androidPackage);
}

export function openStore(appStoreId: string, androidPackage?: string) {
  if (Platform.OS === 'android' && androidPackage) {
    // Play 스토어 앱 → 없으면 웹 페이지(11-06 한배)
    Linking.openURL(`market://details?id=${androidPackage}`)
      .catch(() => Linking.openURL(`https://play.google.com/store/apps/details?id=${androidPackage}`))
      .catch(() => {});
    return;
  }
  Linking.openURL(`https://apps.apple.com/app/id${appStoreId}`).catch(() => {});
}

let alertShowing = false;
let shownThisLaunch = false;
const LAST_KEY = 'updatePrompt.lastShownDay';

function todayKey(s: UpdateState): string {
  const d = new Date(); // 기기 현지 날짜로 센다(UTC면 한국 0~9시에 같은 날 두 번 뜸)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}:${s.latest ?? ''}`;
}

/** 권장 안내를 오늘 아직 안 띄웠나 — 읽기만 한다(적는 것은 실제로 띄운 뒤 markShown) */
async function dueToday(cfg: UpdateConfig, s: UpdateState): Promise<boolean> {
  if (!cfg.store) return !shownThisLaunch; // 기억할 곳이 없으면 실행마다 한 번
  try {
    return (await cfg.store.get(LAST_KEY)) !== todayKey(s);
  } catch {
    return !shownThisLaunch;
  }
}

/** 권장 안내를 띄운 뒤에만 오늘 날짜를 적는다 — 다른 창이 떠 있어 못 띄운 날을 '보여 줌'으로 세지 않게(11-06 알롱 전수 검토) */
function markShown(cfg: UpdateConfig, s: UpdateState) {
  shownThisLaunch = true;
  cfg.store?.set(LAST_KEY, todayKey(s)).catch(() => {});
}

function showPrompt(cfg: UpdateConfig, s: UpdateState) {
  if (alertShowing) return;
  if (!s.forced) markShown(cfg, s);
  const w = updateWords(cfg.lang);
  // 버전 번호는 보이지 않는다(11-04 종인님 "새버전이 있어요에 버전정보는 안보여줘도 돼") — 제목과 단추만
  alertShowing = true;
  const done = () => { alertShowing = false; };
  if (s.forced) {
    appDialog({ title: w.title, msg: w.forced, buttons: [{ text: w.updateNow }], dismissable: false })
      // -1 = 누르지 않고 닫힘(closeDialogs 등) — 스토어로 보내지 않고 안내 상태만 풀어 다음 조회 때 다시 띄운다(11-26 알롱)
      .then((i) => { done(); if (i < 0) return; startUpdate(cfg); });
  } else {
    appDialog({ title: w.title, buttons: [{ text: w.later, kind: 'cancel' }, { text: w.updateNow }] })
      .then((i) => { done(); if (i === 1) startUpdate(cfg); });
  }
}

/**
 * 앱 뿌리 화면에서 한 번 부른다(첫 실행 안내가 끝난 뒤 화면). 앱을 열 때마다 조회해 새 버전이 있으면 안내 창을 띄우고,
 * 지금 상태를 돌려준다 — 설정 버전 줄의 `업데이트` 단추는 이 값의 `available`을 쓴다(같은 값을 쓰려면 useUpdateState).
 */
export function useUpdatePrompt(cfg: UpdateConfig, enabled = true): UpdateState {
  const [state, setState] = useState<UpdateState>(cache?.state ?? { latest: null, available: false, forced: false, prompt: false, level: null });
  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const run = async () => {
      const s = await checkForUpdate(cfgRef.current);
      if (!alive) return;
      setState(s);
      listeners.forEach((l) => l(s));
      // dueToday를 기다리는 동안 화면이 내려가거나 효과가 다시 돌면 옛 실행은 띄우지 않는다(11-07 알롱).
      if (s.prompt && (s.forced || (await dueToday(cfgRef.current, s))) && alive) showPrompt(cfgRef.current, s);
    };
    run();
    // 뒤로 갔다 돌아오면 다시 조회 — background 뒤 inactive를 거쳐 active가 와도 잡도록 '뒤로 갔었음'을 따로 둔다(11-06 알롱 전수 검토).
    // 알림 센터·Face ID처럼 inactive만 오가는 것은 세지 않는다.
    let wentBackground = false;
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'background') wentBackground = true;
      else if (next === 'active' && wentBackground) { wentBackground = false; run(); }
    });
    return () => { alive = false; sub.remove(); };
  }, [enabled]);
  return state;
}

const listeners = new Set<(s: UpdateState) => void>();

/** 안내 창 없이 지금 상태만 — 설정 화면처럼 다른 곳에서 `업데이트` 단추를 그릴 때. useUpdatePrompt가 조회할 때마다 같이 바뀐다. */
export function useUpdateState(): UpdateState {
  const [state, setState] = useState<UpdateState>(cache?.state ?? { latest: null, available: false, forced: false, prompt: false, level: null });
  useEffect(() => {
    listeners.add(setState);
    return () => { listeners.delete(setState); };
  }, []);
  return state;
}
