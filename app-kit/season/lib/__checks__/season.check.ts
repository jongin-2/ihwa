// 계절 판정 경계(seasonNow) — 고정 구간 양끝, 설·추석 -4/-3/+3/+4일, 지역 KR/US/null, 표 밖 해, 겹침 우선순위. 설·추석 날짜는 시험용 표를 넘겨(override) 검사한다.
import { seasonNow, SEASON_TABLE, type SeasonTable } from '../season';
let bad = 0;
const ok = (c: boolean, m: string) => { console.log(`${c ? '맞음' : '다름'} ${m}`); if (!c) bad++; };
const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h, 0, 0);
const T = SEASON_TABLE;  // 실제 표(2027~2031)로 검사
const f = (y: number, m: number, d: number, r: string | null, h = 12) => seasonNow(at(y, m, d, h), r, T);

ok(f(2026, 11, 30, 'KR') === null, '11-30 없음');
ok(f(2026, 12, 1, 'KR', 0) === 'xmas', '12-01 0시 xmas');
ok(f(2026, 12, 25, 'KR', 23) === 'xmas', '12-25 23시 xmas');
ok(f(2026, 12, 26, 'KR', 0) === 'newyear', '12-26 0시 newyear');
ok(f(2027, 1, 6, 'KR', 23) === 'newyear', '01-06 newyear');
ok(f(2027, 1, 7, 'KR', 0) === null, '01-07 없음');
ok(f(2026, 12, 25, 'US') === 'xmas' && f(2026, 12, 31, null) === 'newyear', '지역 US·null도 xmas·newyear');
for (const [off, want] of [[-4, null], [-3, 'seollal'], [0, 'seollal'], [3, 'seollal'], [4, null]] as const) {
  const d = new Date(2028, 0, 27 + off);
  ok(seasonNow(d, 'KR', T) === want, `설 ${off >= 0 ? '+' : ''}${off}일 KR = ${want}`);
}
ok(seasonNow(at(2028, 1, 27), 'CN', T) === 'seollal' && seasonNow(at(2028, 1, 27), 'VN', T) === 'seollal', '설 CN·VN 켜짐');
ok(seasonNow(at(2028, 1, 27), 'US', T) === null && seasonNow(at(2028, 1, 27), null, T) === null, '설 US·지역 모름 꺼짐');
for (const [off, want] of [[-4, null], [-3, 'chuseok'], [0, 'chuseok'], [3, 'chuseok'], [4, null]] as const) {
  const d = new Date(2028, 9, 3 + off);
  ok(seasonNow(d, 'KR', T) === want, `추석 ${off >= 0 ? '+' : ''}${off}일 KR = ${want}`);
}
ok(seasonNow(at(2028, 10, 3), 'CN', T) === null && seasonNow(at(2028, 10, 3), 'US', T) === null && seasonNow(at(2028, 10, 3), null, T) === null, '추석 KR 밖 꺼짐');
ok(seasonNow(at(2032, 2, 7), 'KR', T) === null && seasonNow(at(2032, 9, 15), 'KR') === null && seasonNow(at(2026, 9, 15), 'KR') === null, '표 밖 해(2032·2026) 설·추석 꺼짐');
ok(seasonNow(at(2031, 10, 4), 'KR') === 'chuseok' && seasonNow(at(2031, 10, 5), 'KR') === null && seasonNow(at(2027, 2, 4), 'KR') === 'seollal' && seasonNow(at(2027, 2, 3), 'KR') === null && seasonNow(at(2027, 2, 10), 'KR') === 'seollal' && seasonNow(at(2027, 2, 11), 'KR') === 'valentine', '표 끝·2027 설 창 경계');
ok(seasonNow(at(2027, 9, 12), 'KR') === 'chuseok' && seasonNow(at(2027, 9, 18), 'KR') === 'chuseok' && seasonNow(at(2028, 9, 30), 'KR') === 'chuseok' && seasonNow(at(2028, 10, 6), 'KR') === 'chuseok', '추석 창 월 걸침');
ok(seasonNow(at(2029, 12, 10), 'KR', T) === 'xmas', '표 밖 해도 xmas 켜짐');
// 겹침: 설이 연말 구간 뒤쪽에 걸리는 가상 표 → 설 우선
const O: SeasonTable = { ...T, seollal: { ...T.seollal, dates: { 2030: '2030-01-03' } } };
ok(seasonNow(at(2030, 1, 5), 'KR', O) === 'seollal' && seasonNow(at(2030, 1, 6), 'KR', O) === 'seollal' && seasonNow(at(2030, 1, 7), 'KR', O) === null, '겹치면 설 우선, 지역 밖이면 연말');
ok(seasonNow(at(2030, 1, 5), 'US', O) === 'newyear', '설 지역 밖 US는 newyear');
const P: SeasonTable = { ...T, seollal: { ...T.seollal, dates: { 2030: '2030-09-12' } } };
ok(seasonNow(at(2030, 9, 12), 'KR', P) === 'chuseok', '추석 > 설 우선');
// 12-30 새 시기 넷 — [해, 월, 일, 지역, 기대]. 한배도 같은 시험을 쓴다
for (const [y, m, d, r, want] of [
  [2027, 2, 7, 'US', null], [2027, 2, 8, 'US', 'valentine'], [2027, 2, 14, 'US', 'valentine'], [2027, 2, 15, 'US', null], [2027, 2, 14, null, 'valentine'],
  [2027, 3, 7, 'KR', null], [2027, 3, 8, 'KR', 'whiteday'], [2027, 3, 14, 'JP', 'whiteday'], [2027, 3, 15, 'KR', null], [2027, 3, 14, 'US', null], [2027, 3, 14, null, null],
  [2027, 10, 24, 'KR', null], [2027, 10, 25, 'KR', 'halloween'], [2027, 10, 31, 'US', 'halloween'], [2027, 11, 1, 'US', null], [2027, 10, 31, null, 'halloween'],
  [2027, 11, 21, 'US', null], [2027, 11, 22, 'US', 'thanksgiving'], [2027, 11, 28, 'US', 'thanksgiving'], [2027, 11, 29, 'US', null], [2027, 11, 25, 'KR', null], [2027, 11, 25, 'CA', null], [2027, 11, 25, null, null],
  [2027, 10, 7, 'CA', null], [2027, 10, 8, 'CA', 'thanksgiving'], [2027, 10, 14, 'CA', 'thanksgiving'], [2027, 10, 15, 'CA', null], [2027, 10, 11, 'US', null],
  // 2030 미국 땡스기빙(11-28) 창이 12-01까지 — 크리스마스보다 먼저
  [2030, 12, 1, 'US', 'thanksgiving'], [2030, 12, 2, 'US', 'xmas'], [2030, 12, 1, 'KR', 'xmas'],
  // 2029 설(02-13) 창 02-10~02-16과 밸런타인데이 — 설 지역은 02-10부터 설, 그 밖은 02-14까지 밸런타인데이
  [2029, 2, 8, 'KR', 'valentine'], [2029, 2, 9, 'KR', 'valentine'], [2029, 2, 10, 'KR', 'seollal'], [2029, 2, 14, 'KR', 'seollal'], [2029, 2, 16, 'KR', 'seollal'], [2029, 2, 17, 'KR', null], [2029, 2, 14, 'US', 'valentine'],
  // 2027 설(02-07) 창 끝 02-10이 밸런타인데이 앞부분과 겹침
  [2027, 2, 10, 'KR', 'seollal'], [2027, 2, 11, 'KR', 'valentine'],
] as const) ok(seasonNow(at(y, m, d), r, T) === want, `${y}-${m}-${d} ${r ?? '지역 모름'} = ${want}`);
process.exit(bad ? 1 : 0);
