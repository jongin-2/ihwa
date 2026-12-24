// 공용 softHyphen 조각 길이 시험(12-24) — node --experimental-strip-types app-kit/scripts/test-soft-hyphen.ts, 종료 코드 0이면 통과.
// 첫 조각 2자·끝 조각 3자 이상(’ 빼고 셈), 짧으면 앞(끝 조각)·뒤(첫 조각) 조각에 붙인다.
import { COMMON_BREAKS, fitBreaks, makeSoftHyphen } from '../softHyphen.ts';

const S = '­';
let bad = 0;
const eq = (name: string, got: unknown, want: unknown) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log(ok ? '통과' : '실패', name, ok ? '' : `got=${JSON.stringify(got)} want=${JSON.stringify(want)}`); };

eq('끝 조각 2자는 앞에 붙임 (ru По-ли-ти-ка 꼴 → 끝 ка)', fitBreaks('При-ло-же-ни-ем'), 'При-ло-же-нием');
eq('끝 조각 3자는 그대로', fitBreaks('Nut-zungs-be-din-gun-gen'), 'Nut-zungs-be-din-gun-gen');
eq('첫 조각 1자는 뒤에 붙임', fitBreaks('a-bcd-efg'), 'abcd-efg');
eq('첫 조각 2자는 그대로', fitBreaks('ab-cd-efg'), 'ab-cd-efg');
eq('끝 조각이 연달아 짧으면 길이 3이 될 때까지 붙임(f→de→def)', fitBreaks('abc-de-f'), 'abc-def');
eq('모든 조각이 짧아 한 덩이가 되면 하이픈 없음', fitBreaks('a-b-c'), 'abc');
eq('’는 빼고 셈(n’t = 2자 → 붙임)', fitBreaks('Could-n’t'), 'Couldn’t');
eq('’ 든 끝 조각이 빼고 3자면 유지(d’u-ti-li-sa-tion → 끝 tion 4자)', fitBreaks('d’u-ti-li-sa-tion'), 'd’u-ti-li-sa-tion');
eq('’ 첫 조각 d’u는 빼고 1자 → 뒤에 붙임', fitBreaks('d’-uti-lisation'), 'd’uti-lisation');
eq('조각이 하나뿐이면 그대로', fitBreaks('Adresse'), 'Adresse');
eq('빈 문자열', fitBreaks(''), '');

// makeSoftHyphen: 앱 낱말에도 같은 기준
const { softHyphen, hasBreaks } = makeSoftHyphen(['по-дклю-чить-ся', 'Con-nec-té', 'a-bcd-efg']);
eq('앱 낱말 짧은 끝 조각 붙임(подключить-ся → подклю-читься)', softHyphen('подключиться'), `по${S}дклю${S}читься`);
eq('앱 낱말 자리가 하나도 안 남으면 그대로 + hasBreaks 참', [softHyphen('Connecté'), hasBreaks('Connecté')], ['Con' + S + 'necté', true]);
eq('앱 낱말 첫 조각 1자 붙임', softHyphen('abcdefg'), `abcd${S}efg`);
eq('공용 낱말은 합친 자리만 하이픈(Adresse는 없음)', softHyphen('Adresse'), 'Adresse');
eq('공용 낱말 Aktualisieren 그대로', softHyphen('Aktualisieren'), `Ak${S}tua${S}li${S}sie${S}ren`);
eq("곧은 따옴표 d'utilisation: 글자는 그대로, 자리는 조각 규칙대로(d’u는 ’ 빼고 2자 → 유지)", makeSoftHyphen(["d’u-ti-li-sa-tion"]).softHyphen("d'utilisation"), `d'u${S}ti${S}li${S}sa${S}tion`);

// COMMON_BREAKS 전체가 기준을 지킨다
const len = (c: string) => c.replace(/[’']/g, '').length;
const viol = COMMON_BREAKS.filter((w) => { const c = w.split('-'); return c.length > 1 && (len(c[0]) < 2 || len(c[c.length - 1]) < 3); });
eq('COMMON_BREAKS 모든 낱말 첫 2자·끝 3자 이상', viol, []);
eq('COMMON_BREAKS는 fitBreaks를 거쳐도 그대로', COMMON_BREAKS.filter((w) => fitBreaks(w) !== w), []);
process.exit(bad ? 1 : 0);
