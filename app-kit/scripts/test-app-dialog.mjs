// 공용 AppDialog brokeInsideShyWord 시험(11-22) — node app-kit/scripts/test-app-dialog.mjs app-kit/AppDialog.tsx, 종료 코드 0이면 통과.
// 제목은 하이픈 없이 먼저 그리고, 하이픈 든 낱말 한가운데에서 줄이 나뉜 경우만 하이픈을 넣어 다시 그린다.
import fs from 'fs';
const src = fs.readFileSync(process.argv[2], 'utf8');
// TOKEN·shyWordsBroken·brokeInsideShyWord·keepShyIn을 꺼내 타입 표기만 지우고 돌린다(11-30 낱말별 하이픈).
const body = src.slice(src.indexOf('const TOKEN ='), src.indexOf('/** 화면 읽기'))
  .replace(/export /g, '').replace(/new Set<number>\(\)/g, 'new Set()')
  .replace(/: readonly (string|number)\[\]|: \[number, number, number\]\[\]|\): (number\[\]|boolean|string) \{/g, (m) => (m.startsWith(')') ? ') {' : ''))
  .replace(/\(hyText: string, /g, '(hyText, ');
const { f, keep, words, next } = new Function(`${body};return { f: brokeInsideShyWord, keep: keepShyIn, words: shyWordsBroken, next: nextShyWords };`)();
const S = '­';
const cases = [
  ['de 낱말 사이에서 나뉨', `Konto lö${S}schen?`, ['Konto ', 'löschen?'], false],
  ['ru 낱말 사이에서 나뉨', `Адрес эл. почты ско${S}пи${S}ро${S}ван`, ['Адрес эл. почты ', 'скопирован'], false],
  ['fr 낱말 안에서 나뉨', `Supp${S}ri${S}mer le compte ?`, ['Supprim', 'er le compte ?'], true],
  ['ko 하이픈 없는 낱말 안은 무시', '계정을 삭제할까요?', ['계정을 삭', '제할까요?'], false],
  ['한 줄', `Konto lö${S}schen?`, ['Konto löschen?'], false],
  ['de 경계 낱말이 통째로 다음 줄(11-24 응원석 AX5 Update ver-/fügbar)', `Update ver${S}füg${S}bar`, ['Update ', 'verfügbar'], false],
  ['de 경계 낱말 안에서 나뉨', `Update ver${S}füg${S}bar`, ['Update ver', 'fügbar'], true],
  ['de 진짜 하이픈 뒤 줄바꿈은 낱말 사이(11-24 한배 E-Mail-|Adresse)', `E-Mail-Adresse ko${S}piert`, ['E-Mail-', 'Adresse ', 'kopiert'], false],
  ['ru 진짜 하이픈 없는 낱말 안(11-24 한배)', `Адрес эл. почты ско${S}пи${S}ро${S}ван`, ['Адрес эл. ', 'почты ско', 'пирован'], true],
  ['둘째 낱말 안에서 나뉨', `Konto${S}lö${S}schungs bestä${S}ti${S}gung`, ['Kontolöschungs ', 'bestä', 'tigung'], true],
];
let bad = 0;
for (const [name, t, lines, exp] of cases) { const r = f(t, lines); if (r !== exp) bad++; console.log(r === exp ? '통과' : '실패', name); }
// 낱말별: 안에서 나뉜 낱말만 하이픈을 남긴다(11-24 차곡 de AX5 'Kontoverbin-/dung tren-/nen?')
{
  const t = `Konto${S}ver${S}bin${S}dung tren${S}nen?`;
  const w = words(t, ['Kontoverbin', 'dung trennen?']);
  const got = keep(t, w);
  const ok = got === `Konto${S}ver${S}bin${S}dung trennen?`;
  if (!ok) bad++;
  console.log(ok ? '통과' : '실패', '낱말별 하이픈(차곡 Kontoverbindung만 남고 trennen?은 뺌)');
}
// 두 번째 꺾임(12-24 응원석 낮음): 하이픈을 켠 뒤 다른 낱말이 새로 꺾이면 그 낱말도 켠다.
{
  const t = `Konto${S}ver${S}bin${S}dung tren${S}nen?`;
  const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log(ok ? '통과' : '실패', name, ok ? '' : JSON.stringify(got)); };
  // 1차: 하이픈 없이 그린 줄 → 첫 낱말(0번)만 꺾임
  const w1 = words(t, ['Kontoverbin', 'dung trennen?']);
  check('1차 판정: 첫 낱말만', w1, [0]);
  // 2차: 첫 낱말 하이픈을 켠 줄(켠 하이픈 글자 U+00AD가 줄 글자에 섞여 와도 뗌)에서 둘째 낱말이 새로 꺾임
  const w2 = next(t, [`Kontover${S}bin`, 'dung tren', 'nen?'], w1);
  check('2차 판정: 새로 꺾인 둘째 낱말도 켬(합친 목록, 토막 순번 0·2)', w2, [0, 2]);
  check('2차 결과로 그린 글', keep(t, w2), t);
  // 3차: 더 꺾인 게 없으면 null
  check('3차 판정: 새 꺾임 없음 → null', next(t, ['Kontoverbin', 'dung trennen?'], w2), null);
  check('이미 켠 낱말만 또 꺾임 → null(무한 반복 없음)', next(t, ['Konto', 'verbindung trennen?'], [0, 2]), null);
  check('켠 하이픈 글자(U+00AD)가 줄 글자에 섞여 와도 같은 판정', next(t, [`Konto${S}ver${S}bin`, `dung tren${S}`, 'nen?'], [0]), [0, 2]);
  check('빈 줄·한 줄 → null', next(t, ['Kontoverbindung trennen?'], w1), null);
  // 상한: 훅이 MAX_SHY_PASS(4)번까지만 — 원문에서 상수값 확인
  const m = /export const MAX_SHY_PASS = (\d+)/.exec(src);
  check('판정 횟수 상한 4', m && Number(m[1]), 4);
  // 목록은 늘기만 → 낱말 수(2)를 넘는 반복 불가: 반복 시뮬레이션이 끝난다
  let cur = [], n = 0; const all = [['Kontoverbin', 'dung trennen?'], ['Kontoverbin', 'dung tren', 'nen?']];
  for (let i = 0; i < 10; i++) { const r = next(t, all[Math.min(i, 1)], cur); if (!r) break; cur = r; n++; }
  check('반복 시뮬레이션이 낱말 수 안에서 끝남', n <= 2, true);
}
process.exit(bad);
