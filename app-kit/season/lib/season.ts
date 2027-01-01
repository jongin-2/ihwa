// 계절 효과 판정(순수 TS — 앱 전용 import 없음, 한배가 이 파일을 글자 그대로 복사해 쓰고 12-31 app-kit 원본으로 올라감). 지역 읽기·훅은 useSeason.ts.
// 규칙: 기기 로컬 날짜(그 시간대 0시 경계) 기준. 겹치면 추석 > 설 > 땡스기빙 > 할로윈 > 밸런타인데이 > 화이트데이 > 크리스마스 > 신정(12-30, 한배와 같은 표).
export type SeasonId = 'xmas' | 'newyear' | 'seollal' | 'chuseok' | 'valentine' | 'whiteday' | 'thanksgiving' | 'halloween';
/** 고정 구간 [시작 월, 시작 일, 끝 월, 끝 일](양끝 포함, 끝이 시작보다 앞이면 해를 넘김) */
export type SeasonRange = readonly [number, number, number, number];
export type SeasonTable = {
  xmas: SeasonRange;
  newyear: SeasonRange;
  /** 설·추석 = 해마다 다른 날짜 표('YYYY-MM-DD', 표 밖 해는 끔) + 앞뒤 며칠 + 켜지는 지역(null = 모든 지역) */
  seollal: { dates: Record<number, string>; span: number; regions: readonly string[] | null };
  chuseok: { dates: Record<number, string>; span: number; regions: readonly string[] | null };
  valentine: SeasonRange;
  /** 화이트데이 = 챙기는 나라에서만 */
  whiteday: { range: SeasonRange; regions: readonly string[] };
  halloween: SeasonRange;
  /** 땡스기빙 = 나라마다 [월, 요일(0 일 ~ 6 토), 몇째]로 계산 + 앞뒤 며칠 */
  thanksgiving: { rule: Record<string, readonly [number, number, number]>; span: number };
  /** 지역을 모를 때(region null) 켜지는 시기 */
  unknownRegion: readonly SeasonId[];
};

// 설·추석 양력 날짜(한국 표준시 음력 1/1·8/15, 2027~2031 — prd/season/spec.md 3-1). 표 밖 해는 설·추석이 꺼진다.
export const SEASON_TABLE: SeasonTable = {
  xmas: [12, 1, 12, 25],
  newyear: [12, 26, 1, 6],
  seollal: { dates: { 2027: '2027-02-07', 2028: '2028-01-27', 2029: '2029-02-13', 2030: '2030-02-03', 2031: '2031-01-23' }, span: 3, regions: ['KR', 'CN', 'TW', 'HK', 'VN', 'SG'] },
  chuseok: { dates: { 2027: '2027-09-15', 2028: '2028-10-03', 2029: '2029-09-22', 2030: '2030-09-12', 2031: '2031-10-01' }, span: 3, regions: ['KR'] },
  valentine: [2, 8, 2, 14],
  whiteday: { range: [3, 8, 3, 14], regions: ['KR', 'JP', 'TW', 'CN'] },
  halloween: [10, 25, 10, 31],
  thanksgiving: { rule: { US: [11, 4, 4], CA: [10, 1, 2] }, span: 3 },
  unknownRegion: ['xmas', 'newyear', 'halloween', 'valentine'],
};

const dayNo = (y: number, m: number, d: number) => Math.round(Date.UTC(y, m - 1, d) / 86_400_000);  // 달력 날짜 → 일 번호(시간대·서머타임 영향 없음)
const inRange = (m: number, d: number, r: SeasonRange) => {
  const v = m * 100 + d, a = r[0] * 100 + r[1], b = r[2] * 100 + r[3];
  return a <= b ? v >= a && v <= b : v >= a || v <= b;
};
const near = (y: number, m: number, d: number, s: SeasonTable['seollal']) => {
  const iso = s.dates[y]; if (!iso) return false;
  const [yy, mm, dd] = iso.split('-').map(Number);
  return Math.abs(dayNo(y, m, d) - dayNo(yy, mm, dd)) <= s.span;
};
const regionOk = (region: string | null, list: readonly string[] | null) => list === null || (region !== null && list.includes(region.toUpperCase()));

/** 그해 그달의 n째 요일 날짜 */
export const nthWeekday = (y: number, m: number, wd: number, n: number) => 1 + ((wd - new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 7) % 7) + (n - 1) * 7;

export function seasonNow(d: Date, region: string | null, override?: SeasonTable): SeasonId | null {
  const TB = override ?? SEASON_TABLE;
  const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
  const allow = (id: SeasonId) => region === null ? TB.unknownRegion.includes(id) : true;
  if (allow('chuseok') && region !== null && regionOk(region, TB.chuseok.regions) && near(y, m, day, TB.chuseok)) return 'chuseok';
  if (allow('seollal') && region !== null && regionOk(region, TB.seollal.regions) && near(y, m, day, TB.seollal)) return 'seollal';
  const tg = region !== null ? TB.thanksgiving.rule[region.toUpperCase()] : undefined;
  if (tg && Math.abs(dayNo(y, m, day) - dayNo(y, tg[0], nthWeekday(y, tg[0], tg[1], tg[2]))) <= TB.thanksgiving.span) return 'thanksgiving';
  if (allow('halloween') && inRange(m, day, TB.halloween)) return 'halloween';
  if (allow('valentine') && inRange(m, day, TB.valentine)) return 'valentine';
  if (region !== null && regionOk(region, TB.whiteday.regions) && inRange(m, day, TB.whiteday.range)) return 'whiteday';
  if (allow('xmas') && inRange(m, day, TB.xmas)) return 'xmas';
  if (allow('newyear') && inRange(m, day, TB.newyear)) return 'newyear';
  return null;
}
