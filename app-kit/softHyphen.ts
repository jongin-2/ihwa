// 공용 원본 — ihwa-site/app-kit/softHyphen.ts. 앱에는 글자 그대로 복사하고, 앱 낱말은 makeSoftHyphen(앱 낱말 목록)으로 더한다.
// 고칠 게 있으면 코어에(ihwa-design '큰 글씨·다국어 낱말 끊김').
//
// 왜: React Native iOS 글자는 자동 하이픈이 없어, 큰 글씨(AX)에서 줄 폭보다 긴 낱말이 하이픈 없이 아무 글자에서 꺾인다
// (11-11 차곡·주량체커 AX5 — de 'Nutzungsbedingungen', ru 'конфиденциальности', es 'Recordatorio').
// 정해 둔 낱말에만 사전 음절 자리 숨은 하이픈(U+00AD)을 넣는다. 그 줄에서 꺾일 때만 '-'로 보이고, 한 줄에 들어가면 보이지 않으며
// VoiceOver도 읽지 않는다(차곡 b03020f AX5 es·ru·de·fr 실측). 글자를 줄여 맞추지 않으므로 큰 글씨를 켠 사용자의 크기를 지킨다.
// (Appium·Accessibility Inspector의 label 값에는 U+00AD가 그대로 보이지만 소리 내 읽는 것과는 별개 — 11-18 맵나이츠가 label 덤프로 오해했다 거둠.)
//
// 쓰는 법: 화면에 그릴 때만 softHyphen(text). 저장 값·검색어·서버로 보내는 값에는 넣지 않는다.
// 빠짐 막기(문구에 이미 든 U+00AD는 떼고 봄): 앱 단위 테스트가 모든 언어 문자열에서 띄어쓰기 없는 12자 이상 낱말(라틴·키릴)이 hasBreaks()에 없으면 실패하게 한다.
// 확인 창 제목처럼 큰 굵은 글자는 7자부터(물음표가 붙으면 8칸) — longWords(제목들, 7)(11-11 주량체커 AX5 fr 'Supprimer', 11-12 알롱 ru 'аккаунт?'). 확인 창은 AppDialog의 setDialogText(softHyphen)로 넣는다.
// 좁은 칸에 여러 줄로 들고 글자 상한이 없는 글(설정 줄 제목·보조 글·확인 창 본문 — AX5 폭 약 7~9글자)은 8자부터 — longWords(그 글들, 8)
//   (11-13 맵나이츠 fb91706 AX5 ru 'Вибраци/я'·'персонаже/й'). 한 줄 맞춤·상한 1.3 글자는 줄여 맞추므로 빼도 된다.
// 조각 길이: 첫 조각 2자·끝 조각 3자 이상(’ 빼고 셈) — makeSoftHyphen이 앱 낱말에도 자동으로 맞춘다(fitBreaks, 12-24).
// 음절 자리는 각 언어 사전 분철(Duden·RAE·Larousse·러시아어 음절 규칙)을 따른다. '-'로 적는다.

/** 모든 앱 설정·법 문서 줄에 나오는 공통 낱말(앱 낱말은 앱에서 더함). */
export const COMMON_BREAKS: readonly string[] = [
  // de
  'Nut-zungs-be-din-gun-gen', 'Da-ten-schutz-er-klä-rung', 'Be-nach-rich-ti-gun-gen', 'Mit-tei-lun-gen', 'Er-in-ne-rung', 'Ein-stel-lun-gen',
  // es
  'Re-cor-da-to-rio', 'No-ti-fi-ca-cio-nes', 'In-for-ma-ción', 'Pri-va-ci-dad',
  // fr
  'con-fi-den-tia-lité', 'No-ti-fi-ca-tions', 'd’u-ti-li-sa-tion', 'Con-di-tions', 'Po-li-tique',
  // ru
  'кон-фи-ден-ци-аль-но-сти', 'ис-поль-зо-ва-ния', 'Уве-дом-ле-ния', 'На-по-ми-на-ние', 'Ли-цен-зии', 'кон-фі-ден-цій-но-сті',
  // 공용 업데이트 안내창(UpdatePrompt)·문서 보기(LegalDocView) 낱말 — 확인 창 제목 기준 8자부터(11-11 응원석 지적). 맥 애플 사전 분철(CFStringGetHyphenationLocationBeforeIndex), tr·id는 음절 규칙, 한 글자 조각은 붙임.
  // en·de·es·fr·it·pt·nl·sv
  'Avail-able', 'Ak-tua-li-siere', 'ak-tua-li-sie-ren', 'Ak-tua-li-sie-ren', 'ver-füg-bar',
  'Ac-tua-liza', 'Ac-tua-li-za-ción', 'Ac-tua-li-zar', 'dis-po-ni-ble', 'con-ti-nuer', 'uti-li-ser', 'né-ces-saire',
  'Ag-giorna', 'Ag-gior-na-mento', 'con-ti-nuare', 'di-spo-ni-bile',
  'Atua-li-za-ção', 'Atua-li-zar', 'Atua-lize', 'con-ti-nuar', 'dis-po-ní-vel',
  'be-schik-baar', 'bij-wer-ken', 'Bij-wer-ken', 'ge-brui-ken', 'fort-sätta', 'Upp-da-tera', 'Upp-da-te-ring',
  // pl·cs
  'Póź-niej', 'Poz-ději', 'blij-ven', 'an-vända', 'ak-tu-ali-za-cja', 'Ak-tu-ali-zuj', 'apli-ka-cji', 'Do-stępna', 'ko-rzy-stać', 'Zak-tu-ali-zuj',
  'ak-tua-li-zace', 'Ak-tua-li-zo-vat', 'Ak-tua-li-zujte', 'ap-li-kaci', 'dis-po-zici', 'pou-ží-vat',
  // tr·id(음절 규칙)
  'gün-celle', 'Gün-celle', 'Gün-cel-leme', 'gün-cel-leme', 'gün-cel-le-yin', 'ge-rekli', 'Kul-lan-maya',
  'me-ma-kai', 'ap-li-kasi', 'Pem-ba-ruan', 'Per-ba-rui', 'se-ka-rang', 'ter-se-dia',
  // ru·uk
  'До-ступно', 'Об-но-вите', 'Об-но-вить', 'про-дол-жить', 'об-нов-ле-ние', 'при-ло-же-нием', 'поль-зо-ваться',
  'До-ступне', 'Оно-віть', 'Оно-вити', 'Піз-ніше', 'онов-лення', 'за-сто-сун-ком', 'ко-ри-сту-ва-тися',
  // 문서 보기 메일 복사 창 제목(11-13 '이메일 주소를 복사했어요'가 제목으로 — 한배 제보, 20개 언어 7자 이상 전부). 맥 애플 사전 분철, fr Adresse·tr·id는 음절 규칙
  'ad-dress', 'Di-rec-ción', 'co-piada', 'En-de-reço', 'co-pi-ado', 'Adresse', 'ko-piert', 'In-di-rizzo', 'co-piato',
  'mail-adres', 'ge-ko-pi-eerd', 'post-adres-sen', 'ko-pi-era-des', 'Sko-pio-wano', 'mai-lová', 'zko-pí-ro-vána',
  'kop-ya-landı', 'di-sa-lin', 'ско-пи-ро-ван', 'еле-ктрон-ної', 'ско-пі-йо-вано',
];

const norm = (w: string) => w.replace(/'/g, '’'); // 곧은 따옴표(d'utilisation)도 같은 낱말로 본다

/** 조각 길이 기준(12-24 — 차곡 38f2829·맵나이츠 0b0b31e7): 첫 조각 2자·끝 조각 3자 이상, ’는 빼고 셈. 큰 글씨에서 짧은 조각만 다음 줄로 넘어가는 꺾임('подключить-/ся')을 막는다. */
export const MIN_HEAD = 2;
export const MIN_TAIL = 3;
const len = (c: string) => c.replace(/[’']/g, '').length;
/** 하이픈('-')으로 조각 낸 낱말에서 짧은 첫·끝 조각을 이웃 조각에 붙여 돌려준다. 자리가 하나도 안 남으면 하이픈 없는 낱말이 된다(사전에는 그대로 있어 hasBreaks는 참). */
export function fitBreaks(word: string): string {
  const c = word.split('-');
  while (c.length > 1 && len(c[c.length - 1]) < MIN_TAIL) { const t = c.pop()!; c[c.length - 1] += t; }
  while (c.length > 1 && len(c[0]) < MIN_HEAD) { const h = c.shift()!; c[0] = h + c[0]; }
  // 첫 조각을 붙이느라 끝 조각이 다시 짧아지는 일은 없다(붙이면 길어지기만 함) — 끝만 한 번 더 본다
  while (c.length > 1 && len(c[c.length - 1]) < MIN_TAIL) { const t = c.pop()!; c[c.length - 1] += t; }
  return c.join('-');
}

/** 앱 낱말을 더해 화면용 함수와 사전 확인 함수를 만든다. */
export function makeSoftHyphen(appBreaks: readonly string[] = []) {
  // 낱말(따옴표 정규화) → 하이픈을 넣을 글자 위치. 값은 위치만 두고 화면 글자는 원래 낱말에 넣는다(곧은 따옴표 그대로 — 11-11 차곡 fr d'utilisation).
  const map = new Map<string, number[]>();
  for (const raw of [...COMMON_BREAKS, ...appBreaks]) {
    const w = fitBreaks(raw); // 앱 낱말도 같은 기준(짧은 조각은 앞 조각에 붙임)
    const at: number[] = [];
    let n = 0;
    for (const ch of w) { if (ch === '-') at.push(n); else n += ch.length; }
    map.set(norm(w.replace(/-/g, '')), at);
  }
  const put = (w: string, at: number[]) => { let o = '', i = 0; for (const k of at) { o += w.slice(i, k) + '\u00AD'; i = k; } return o + w.slice(i); };
  return {
    /** 화면에 그릴 글자에 정해 둔 긴 낱말의 숨은 하이픈을 넣는다(모르는 낱말은 그대로, 하이픈 말고는 원문 글자 그대로). */
    softHyphen: (text: string): string => text.replace(/[\p{L}’']+/gu, (w) => { const at = map.get(norm(w)); return at ? put(w, at) : w; }),
    /** 단위 테스트용 — 이 낱말에 하이픈 자리가 있는가. */
    hasBreaks: (word: string): boolean => map.has(norm(word.replace(/\u00AD/g, ''))),
  };
}

/** 단위 테스트용 — 문자열들에서 하이픈 자리가 필요한 긴 낱말(띄어쓰기 없는 12자 이상, 라틴·키릴)을 뽑는다. */
export function longWords(texts: readonly string[], min = 12): string[] {
  const out = new Set<string>();
  for (const t of texts) for (const w of t.replace(/\u00AD/g, '').match(/[\p{Script=Latin}\p{Script=Cyrillic}’']+/gu) ?? []) if (w.length >= min) out.add(norm(w));
  return [...out];
}

// 영문·숫자와 뒤 한글 사이 줄바꿈 막기(11-13 — 차곡 'CGK / 도'·주량체커 '약 1 / 잔'·알롱 TextKit 실험 1092건 중 205건 끊김 → U+2060 뒤 48건, 남은 것은 낱말이 줄보다 넓은 폭뿐).
// iOS 어절 줄바꿈(hangul-word)도 숫자·라틴·%·닫는 괄호 → 한글 경계는 끊을 자리로 본다. 그 사이에 U+2060(WORD JOINER, 폭 0·VoiceOver 안 읽음)을 넣는다.
// 화면에 그릴 때만. 여러 번 불러도 같다(이미 넣은 자리는 앞 글자가 U+2060이라 다시 안 맞음). 확인 창은 setDialogText((t) => glueHangul(softHyphen(t))).
const GLUE_BEFORE_HANGUL = /([0-9A-Za-z%)\]])(?=[가-힣])/g; // ko-ok: 줄바꿈 규칙(화면 문구 아님)
export function glueHangul(text: string): string {
  return text.replace(GLUE_BEFORE_HANGUL, '$1\u2060');
}

// 조각으로 들어온 글(<Text>{n}잔</Text> → [3, '잔'])은 조각 사이 경계도 본다(11-13 주량체커 d4d5d14 AppText). 문자열 조각만 바꾸고 요소·숫자는 그대로.
// shy: 조각마다 먼저 적용할 변환(보통 앱 softHyphen). 쓰기: Text 래퍼에서 Array.isArray(children) ? glueHangulParts(Children.toArray(children), softHyphen) : …
// Children.toArray를 거친다 — 새 배열을 그대로 자식으로 넘기면 React가 목록으로 보고 중첩 <Text>에 key 경고를 낸다(11-13 차곡 5fd2636).
export function glueHangulParts<T>(parts: readonly T[], shy: (t: string) => string = (t) => t): (T | string)[] {
  return parts.map((p, i) => {
    if (typeof p !== 'string') return p;
    const prev = i > 0 ? parts[i - 1] : null;
    const tail = typeof prev === 'number' ? String(prev) : typeof prev === 'string' ? prev : '';
    const g = glueHangul(shy(p));
    return tail && /^[가-힣]/.test(g) && /[0-9A-Za-z%)\]]$/.test(tail) ? '\u2060' + g : g; // ko-ok: 줄바꿈 규칙(화면 문구 아님)
  });
}
