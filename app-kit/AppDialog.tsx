// ⚠️ 공용 원본 — ihwa-site/app-kit/AppDialog.tsx. 앱 저장소에는 이 파일을 글자 그대로 복사해 둔다(고치려면 원본을 고치고 앱마다 다시 복사).
// 앱 확인 창 — iOS 경고창(Alert.alert) 대신 앱 카드 모양을 화면 가운데에 띄운다.
// 10-27 종인님(한배) "그만둘까요나 로그아웃 계정삭제도 자체 다이얼로그 디자인이 입혀져야지 어색하잖아", "하단이 아니라 화면 중간에 떠야지"
//   → 같은 날 "모든 앱에 넓혀"(코어 질문 창). 원래 모양은 한배 impl/app/src/components/AppDialog.tsx.
//  · 모양: 가운데 카드(좌우 24·모서리 28 continuous·최대 폭 400), 제목 17 Semibold(줄 22), 설명 15 보조색(줄 20), 단추 높이 44·모서리 22 continuous 알약(12-24 알롱 12-01 HIG 제안 적용 — 출처는 코어 큐 줄뿐, 애플 원문 수치 아님).
//    단추 둘은 가로로(회색 취소 + 강조색 실행, 지우기·그만두기는 빨강), 셋 이상은 세로로. 다크에선 카드에 가는 테두리.
//    앱에 세로 쌓기 확인 카드가 이미 있으면 Host에 stack을 켠다 — 늘 세로, 위가 실행·아래가 취소(10-27 알롱 ConfirmCard B1과 같은 배치).
//    빨강은 흰 글자 대비 4.5 이상(라이트 #D70015 5.4 · 다크 #D63A2F 4.7 — iOS 다크 빨강 #FF453A는 3.4라 쓰지 않음, 10-27 알롱).
//    한국어는 단어 중간에서 꺾이지 않게 lineBreakStrategyIOS hangul-word(10-27 알롱 "완전/히").
//    큰 글씨: 제목·설명은 줄이지 않고 글 칸만 스크롤(카드 최대 85%), 단추 글자는 1.5(11-13 주량체커 비평: 1.3이면 AX5에서 단추가 창에서 가장 작음 — 제목 상한과 같게)·한 줄 줄여 맞추기, 단추 높이 최소 44(12-24 HIG 제안, 전엔 50 — 11-11 공통안·10-30 주량체커 SET-43).
//    제목은 상한 2.65, 가장 긴 낱말이 한 줄에 안 들면 그 제목만 상한을 낮춤(11-13 맵나이츠 AX5 "로그아웃할까/요?"). 제목 띠가 있으면 띠가 카드 맨 위에 붙는다.
//    긴 낱말: 앱이 setDialogText(softHyphen)를 한 번 부르면 제목·설명·단추에 숨은 하이픈이 들어간다 — 공용 사본(LegalDocView·UpdatePrompt)이 여는 창에도(11-11 주량체커 AX5 fr 'Supprim/er').
//    창 안에 입력 칸이 있으면 키보드 높이만큼 카드를 올린다(11-30 맵나이츠).
//    창 위 층(aboveLayer, 12-24 응원석): 창이 열려 있는 동안 앱 토스트가 창 아래 깔려 안 보이는 문제 — Host에 aboveLayer를 주면 창(Modal) 안 맨 위에 그린다. 안 주면 동작이 전혀 안 바뀐다.
//  · 바깥을 누르거나 뒤로 가기면 취소 단추(kind 'cancel')를 누른 것과 같다 — 취소 단추가 없거나 dismissable: false면 닫히지 않는다.
//  · 창이 떠 있는 동안 새 요청은 줄을 서서 차례로 뜬다.
//  · 층(10-27 알롱): 네이티브 시트(pageSheet·modal 화면)가 떠 있으면 앱 뿌리의 RN Modal은 "already presenting"으로 뜨지 않는다.
//    그래서 시트·모달 화면마다 그 안에 Host를 하나 더 두고, 가장 나중에 붙은(가장 위) Host 하나만 창을 그린다.
//    창이 떠 있던 시트가 닫히면 그 요청은 아래 층 Host로 넘어가 다시 뜬다. 시트 안 Host는 모양 값을 생략하면 맨 아래(앱 뿌리) Host 값을 쓴다.
// 쓰는 법: 앱 뿌리(내비게이션 바깥, 맨 마지막 자식)에 <AppDialogHost accent={브랜드색} />, 시트·모달 화면 안에는 <AppDialogHost />.
//    모달 아래에서 presentation 없이 push한 화면도 expo-router가 암묵적 모달로 띄우므로 Host가 필요하다 — 탭 밖 모든 화면에 붙인다(층은 붙은 순서라 맨 위 하나만 그려 이중 표시 없음).
//    빠지면 창이 아래 모달 Host로 가 네이티브 모달 뒤에 그려지고 투명 창이 남아 터치가 막힌다(11-20 차곡 e66745b).
// 화면을 떠날 때(blur·unmount·딥 링크로 다른 화면) closeDialogs(owner)로 그 화면이 appDialog({ owner })로 띄운 창만 취소로 닫는다 —
//    안 닫으면 창이 새 화면 위로 따라와 보이지 않는 대상을 지울 수 있다(11-20 차곡 딥 링크 삭제 확인 창).
//    시트·모달 화면 안에서 띄우는 창은 알림 하나라도 owner를 달고 그 화면이 사라질 때 닫는다 — owner 없는 창은 시트가 걷힐 때 아래 층으로 넘어가 다시 뜨는데,
//    시트 내림과 어긋나면 보이지 않는 덮개가 남아 모든 터치가 막힌다(11-26 알롱 DLG-02·차곡 방침 메일 복사, 0.6초 미룸으로도 일부 재현).
//   const i = await appDialog({ title, msg, buttons: [{ text: '취소', kind: 'cancel' }, { text: '삭제', kind: 'destructive' }] })
//   → 누른 단추 순번(바깥을 눌러 닫으면 취소 단추 순번). Host가 하나도 없으면 iOS 경고창으로 대신 띄운다(멈추지 않게).
// 앱마다 다른 값: accent(실행 단추 색)·onAccent(그 위 글자색, 기본 흰색)·colors(카드·글자 색을 앱 장면 값으로 바꿀 때만)·stack(늘 세로 쌓기).
//   colors.card는 불투명 색만 — 반투명이면 아래 '더 있음' 흐림 띠가 카드 위에 한 번 더 겹쳐 띠 자리만 진한 네모로 보인다(11-18 한배 rgba(255,255,255,.97)).
//   장식(11-12 맵나이츠 'A 절충' — 모두 선택, 안 주면 지금 모양 그대로): radius(카드 모서리, 기본 28)·frame(2px 테두리+안쪽 이중선 2px/1px)
//   ·cornerOrnament(모서리 L자 4개 14×2·2×14, 안쪽 6)·titleBand(위·아래 선 있는 제목 띠+양끝 마름모 — 위 빛·아래 선 따로, 바탕 그라데이션은 back, 글자는 textStyle)·buttons(종류별 단추 색·테·모서리·뒤판 그리기 — 그라데이션은 앱이 back으로).
// 공용 원본 LegalDocView(메일 주소 복사 알림)·UpdatePrompt(업데이트 안내)가 './AppDialog'로 이 파일을 쓴다 — 셋을 같은 폴더에 함께 복사한다.
// 필요한 라이브러리: 없음(react-native만).
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Alert, Keyboard, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme, useWindowDimensions, type ColorValue, type TextStyle } from 'react-native';

// disabled: 흐림(투명도 0.4·누름 무시) — body 안에서 고르기 전엔 실행 단추를 막을 때. 고른 뒤엔 updateDialog로 바꾼다(11-12 맵나이츠 신고 사유·골드 모자람).
// dim: 모양만 흐림(투명도 0.4)·누름은 그대로 — 눌렀을 때 왜 안 되는지 알려 줄 때(앱이 그 순번을 받아 토스트 등, 11-13 맵나이츠 골드 부족 [사기]).
export type DialogButton = { text: string; kind?: 'cancel' | 'primary' | 'destructive'; disabled?: boolean; dim?: boolean };
// body: 설명 글 아래(단추 위)에 그림 등 앱이 그린 내용을 넣을 때만(11-12 맵나이츠 장비·초상 확인 창). 안 주면 지금 그대로, Host가 없어 iOS 경고창으로 갈 땐 빠진다.
export type DialogOptions = { title: string; msg?: string; body?: ReactNode; buttons: DialogButton[]; dismissable?: boolean; owner?: unknown };
type Req = DialogOptions & { done: (i: number) => void };
type Palette = { card: string; text: string; sub: string; fill: string; red: string };
type Kind = 'cancel' | 'primary' | 'destructive';
export type ButtonLook = { bg?: ColorValue; fg?: ColorValue; border?: ColorValue; radius?: number; back?: (pressed: boolean) => ReactNode };
export type Look = {
  accent?: ColorValue; onAccent?: ColorValue; colors?: { light?: Partial<Palette>; dark?: Partial<Palette> }; stack?: boolean;
  radius?: number;
  frame?: { border: ColorValue; innerLo: ColorValue; innerHi: ColorValue };
  cornerOrnament?: ColorValue;
  titleBand?: { from: ColorValue; to: ColorValue; text: ColorValue; line: ColorValue; topLight?: ColorValue; bottomLine?: ColorValue; back?: () => ReactNode; textStyle?: TextStyle };
  buttons?: Partial<Record<Kind, ButtonLook>>;
  // overlay: 창(Modal) 안 맨 위에 앱이 그릴 것 — 인터넷 끊김 막기 화면처럼 떠 있는 창까지 덮어야 할 때(12-01 맵나이츠 '온라인에서만').
  // 창은 네이티브 Modal이라 앱 루트에 둔 막기 화면이 그 아래로 깔린다. 뿌리 Host에 한 번 주면 시트 안 Host도 물려받는다.
  // 돌려준 것이 화면 전체를 덮으려면 스스로 absoluteFill이어야 한다. 안 주거나 null이면 지금과 같다.
  overlay?: () => ReactNode;
  // aboveLayer: 창 위 층 — 창이 열려 있는 동안에도 보여야 하는 앱 토스트·배너 자리(12-24 응원석: 창은 네이티브 Modal이라 앱 루트의 토스트가 창 아래로 깔림).
  // Modal 안 맨 위(overlay보다도 위)에 터치를 막지 않는 전체 화면 칸(box-none)으로 깔리므로 돌려준 것은 위치(top/bottom)만 잡으면 된다.
  // 창이 안 떠 있으면 그려지지 않는다(그땐 앱 루트 토스트가 보임) — 같은 토스트를 둘 다 그리면 창이 열린 동안 두 벌이 겹치니 앱이 isDialogOpen()으로 한쪽만.
  // 뿌리 Host에 한 번 주면 시트 안 Host도 물려받는다. 안 주거나 null이면 지금과 같다.
  aboveLayer?: () => ReactNode;
};
type Layer = { look: Look; cur: Req | null; give: (r: Req | null) => void; redraw: () => void };

const layers: Layer[] = []; // 붙은 순서 = 아래 → 위
const queue: Req[] = [];

// 가장 위 층이 비었으면 줄의 맨 앞 요청을 띄운다
function pump() {
  const top = layers[layers.length - 1];
  if (!top || top.cur || !queue.length) return;
  top.cur = queue.shift()!;
  top.give(top.cur);
}

// 제목 큰 글씨 상한 — 상한 2배(규칙 ⑧, 12-07). 19pt가 AX5 약 3.1배면 '삭제할까요?'의 '?'가 혼자 떨어짐(11-13 차곡 1.0.6 재회귀) — 12-24부터 기준 글자 17(TITLE_PT).
// AppDialog만 복사한 앱도 돌게 TextFit을 가져오지 않고 값을 둔다.
const TITLE_MUL = 2;
const TITLE_PT = 17; // 제목 글자 크기(12-24 HIG 제안, 전엔 19) — titleMul·본문 상한 비율의 기준
// 한 낱말이 칸 폭을 넘으면 글자 단위로 꺾이므로(AX5 ko '로그아웃할까/요?', 11-13 맵나이츠) 그 제목만 상한을 낮춰 가장 긴 낱말이 한 줄에 들게 한다.
// 낱말 폭은 글자 수로 어림(한글·한자·가나 1em, 그 밖 0.66em — 굵은 라틴·키릴 평균보다 넉넉히). 숨은 하이픈(U+00AD)·공백·하이픈에서 끊을 수 있으니 그 사이 조각으로 잰다.
const WIDE = /[\u1100-\u11FF\u3040-\u30FF\u3130-\u318F\u4E00-\u9FFF\uAC00-\uD7AF\uFF00-\uFFEF]/;
export function titleMul(text: string, fontSize: number, width: number): number {
  let em = 0;
  for (const part of text.split(/[\s\u00AD\-‐–—/]+/)) {
    let w = 0;
    for (const ch of part.replace(/\u2060/g, '')) w += WIDE.test(ch) ? 1 : 0.66;
    if (w > em) em = w;
  }
  return em ? Math.max(1, Math.min(TITLE_MUL, width / (fontSize * em))) : TITLE_MUL;
}

/** 제목은 먼저 숨은 하이픈 없이 그리고, 실제 줄 나눔(onTextLayout)이 하이픈 넣은 낱말 안에서 일어났을 때만 그 낱말에 하이픈을 넣어 다시 그린다.
 *  글자 폭 어림으로 판정하면 글꼴·글자마다 틀렸다(11-22 맵나이츠 de AX5 'Konto lö-/schen?' — 하이픈이 있으면 줄을 끝까지 채우느라 둘째 줄에 들어갈 낱말도 꺾임,
 *  한배 ru AX5 'почты ско-/пирован' — 키릴 굵은 글자 실측 약 0.57em인데 어림 0.66em이라 들어가는 낱말을 못 들어간다고 봄).
 *  낱말은 공백과 진짜 하이픈·빗금에서 나눈다(titleMul과 같은 기준) — 공백만 보면 'E-Mail-|Adresse'처럼 진짜 하이픈 뒤 정상 줄바꿈도 낱말 안으로 보고
 *  하이픈을 켜 'ko-/piert'가 꺾였다(11-24 한배 de AX5, 응원석 es 'Actualiza-/ción dispo-/nible').
 *  하이픈은 안에서 나뉜 낱말에만 남긴다 — 제목 전체를 켜면 들어갈 낱말까지 꺾였다(11-24 차곡 de AX5 'Kontoverbin-/dung tren-/nen?').
 *  hyText = 하이픈 든 제목, lines = 하이픈을 뺀 글로 그린 줄들의 글자. 돌려주는 값 = 한가운데에서 줄이 나뉜 하이픈 든 낱말의 순번(TOKEN 토막 순번). */
const TOKEN = /\s+|[-‐–—/]|[^\s\-‐–—/]+/g;
export function shyWordsBroken(hyText: string, lines: readonly string[]): number[] {
  const spans: [number, number, number][] = [];
  let out = 0;
  (hyText.match(TOKEN) ?? []).forEach((m, i) => {
    const clean = m.replace(/\u00AD/g, '');
    if (m.includes('\u00AD')) spans.push([out, out + clean.length, i]);
    out += clean.length;
  });
  const hit = new Set<number>();
  let at = 0;
  for (let i = 0; i < lines.length - 1; i++) {
    at += lines[i].length;
    for (const [s, e, k] of spans) if (at > s && at < e) hit.add(k);
  }
  return [...hit];
}
export function brokeInsideShyWord(hyText: string, lines: readonly string[]): boolean {
  return shyWordsBroken(hyText, lines).length > 0;
}
/** words(shyWordsBroken 결과)에 든 낱말만 숨은 하이픈을 남기고 나머지는 뺀다. */
export function keepShyIn(hyText: string, words: readonly number[]): string {
  return (hyText.match(TOKEN) ?? []).map((m, i) => (words.includes(i) ? m : m.replace(/\u00AD/g, ''))).join('');
}
/** 이미 하이픈을 켠 낱말(cur) 말고, 하이픈을 켠 채 다시 그린 줄(lines — 켠 하이픈 글자는 떼고 잼)에서 새로 한가운데가 꺾인 낱말이 있으면 합친 목록을, 없으면 null(더 켤 것 없음)을 돌려준다.
 *  하이픈을 켜면 그 낱말이 줄을 끝까지 채워 뒤 낱말이 새로 꺾일 수 있다(12-02 응원석 — 처음엔 한 번만 판정해 두 번째 꺾임은 하이픈 없이 글자 단위로 갈렸다). 목록은 늘기만 하므로 반복은 낱말 수에서 멈춘다. */
export function nextShyWords(hyText: string, lines: readonly string[], cur: readonly number[]) {
  const add = shyWordsBroken(hyText, lines.map((t) => t.replace(/\u00AD/g, ''))).filter((k) => !cur.includes(k));
  return add.length ? [...cur, ...add].sort((a, b) => a - b) : null;
}
/** 화면 읽기(VoiceOver·TalkBack) 이름 — 숨은 하이픈·낱말 이음(U+2060)을 뺀다(11-24 맵나이츠 de 'Ak­tua­li­sie­ren'가 그대로 이름에 들어감, ihwa-design '화면 읽기엔 안 들어감'). */
const spoken = (t: string) => t.replace(/[\u00AD\u2060]/g, '');

/** 제목 하이픈 판정 횟수 상한 — 처음 판정 1번 + 다시 판정 3번. 낱말이 늘기만 하니 끝나지만, 글꼴·폭이 줄 나눔을 흔드는 드문 경우에도 다시 그리기가 이어지지 않게 둔 안전장치. */
export const MAX_SHY_PASS = 4;

/** 숨은 하이픈 든 제목을 그리는 훅 — 처음엔 하이픈 없이 그리고, onTextLayout에서 하이픈 든 낱말 한가운데서 줄이 갈렸으면 그 낱말에만 하이픈을 남겨 다시 그린다.
 *  하이픈을 켠 뒤에도 다시 그린 줄을 보아 다른 낱말이 새로 꺾였으면 그 낱말도 켠다(최대 MAX_SHY_PASS번, 12-24 — 전엔 한 번뿐).
 *  key가 바뀌면(기본은 글 자체) 판정을 처음부터 — 창 제목은 요청마다 key를 따로 줘 이전 창 판정이 남지 않게 한다.
 *  쓰기: const t = useShyTitle(raw); <Text onTextLayout={t.onTextLayout}>{t.text}</Text> (12-21 알롱 OfflineGate 복제 걷어내기 제안). */
export function useShyTitle(raw: string, key: unknown = raw): { text: string; onTextLayout: (e: { nativeEvent: { lines: { text: string }[] } }) => void } {
  const [hy, setHy] = useState<{ k: unknown; w: number[]; n: number } | null>(null);
  const keep = hy !== null && hy.k === key;
  return {
    text: keep ? keepShyIn(raw, hy.w) : raw.replace(/\u00AD/g, ''),
    onTextLayout: (e) => {
      const lines = e.nativeEvent.lines.map((l) => l.text);
      if (!keep) {
        const w = shyWordsBroken(raw, lines);
        if (w.length) setHy({ k: key, w, n: 1 });
        return;
      }
      if (hy.n >= MAX_SHY_PASS) return;
      const w = nextShyWords(raw, lines, hy.w);
      if (w) setHy({ k: key, w, n: hy.n + 1 });
    },
  };
}
let shown: (t: string) => string = (t) => t;
/** 앱 뿌리에서 한 번 — 창에 그릴 글자 변환(보통 makeSoftHyphen(앱 낱말).softHyphen). 기본은 그대로. iOS 경고창 대신 띄울 땐 쓰지 않는다. */
export function setDialogText(fn: (t: string) => string): void { shown = fn; }
/** 창에 그릴 글자 변환을 앱 부품이 같은 규칙으로 쓸 때(11-18 맵나이츠 닫을 수 없는 안내 창 — 사본 복제 걷어내기). */
export const dialogText = (t: string): string => shown(t);

/** 카드 장식(안쪽 이중선·모서리 L자) — 카드 View 안 맨 앞에 둔다. 앱이 같은 장식의 다른 창을 만들 때도 같은 값으로 그리게 내보낸다(11-18 맵나이츠).
 *  frame·cornerOrnament가 없으면 아무것도 그리지 않는다(바깥 2px 테두리는 카드 style 몫). */
export function DialogFrame({ look }: { look: Pick<Look, 'radius' | 'frame' | 'cornerOrnament'> }) {
  return (
    <>
      {look.frame && (
        <View pointerEvents="none" style={[st.fill, { margin: 2, borderWidth: 2, borderColor: look.frame.innerLo, borderRadius: Math.max(0, (look.radius ?? 28) - 4) }]}>
          <View style={[st.fill, { borderWidth: 1, borderColor: look.frame.innerHi, borderRadius: Math.max(0, (look.radius ?? 28) - 6) }]} />
        </View>
      )}
      {look.cornerOrnament != null && (['tl', 'tr', 'bl', 'br'] as const).map((k) => {
        const v = k[0] === 't' ? { top: 6 } : { bottom: 6 };
        const h = k[1] === 'l' ? { left: 6 } : { right: 6 };
        return (
          <View key={k} pointerEvents="none" style={[st.orn, v, h]}>
            <View style={[st.ornH, { backgroundColor: look.cornerOrnament }, k[0] === 't' ? { top: 0 } : { bottom: 0 }, k[1] === 'l' ? { left: 0 } : { right: 0 }]} />
            <View style={[st.ornV, { backgroundColor: look.cornerOrnament }, k[0] === 't' ? { top: 0 } : { bottom: 0 }, k[1] === 'l' ? { left: 0 } : { right: 0 }]} />
          </View>
        );
      })}
    </>
  );
}

/** 지금 떠 있는 창(가장 위 층)의 단추·글·body를 바꾼다 — body 안 선택에 따라 단추 흐림을 풀 때. 떠 있는 창이 없으면 아무것도 안 한다. */
// 지금 창이 떠 있거나 줄 서 있는지 — '다른 창이 떠 있으면 띄우지 않는' 조건부 안내 창용(12-21 주량체커 제안)
export function isDialogOpen(): boolean { return layers.some((l) => l.cur) || queue.length > 0; }

export function updateDialog(patch: Partial<Pick<DialogOptions, 'buttons' | 'msg' | 'body'>>): void {
  const top = [...layers].reverse().find((l) => l.cur);
  if (!top || !top.cur) return;
  Object.assign(top.cur, patch);
  top.redraw();
}

/** 떠 있는 창과 줄 선 창을 닫는다 — 각 요청은 취소 단추 순번(없으면 -1)으로 끝난다(바깥을 눌러 닫은 것과 같음). 화면을 떠날 때 부른다.
 *  owner를 주면 appDialog({ owner })로 띄운 그 화면의 창만 닫는다 — 안 주면 이어 받기·강제 업데이트 같은 전역 창까지 닫혀
 *  사용자가 고르지 않은 선택(-1)으로 끝나므로, 화면에서 부를 땐 늘 owner를 준다(11-20 차곡).
 *  owner 없이 부르면 닫을 수 없는 창(dismissable: false — 강제 업데이트 등)은 남긴다(11-26 알롱 DLG-02: 딥 링크가 시트를 걷기 전 모든 창을 닫다
 *  강제 업데이트 창이 -1로 끝나 누르지 않았는데 스토어로 감). */
export function closeDialogs(owner?: unknown): void {
  const mine = (r: Req) => (owner === undefined ? r.dismissable !== false : r.owner === owner);
  const cancelOf = (r: Req) => r.buttons.findIndex((b) => b.kind === 'cancel');
  for (const l of layers) if (l.cur && mine(l.cur)) { const r = l.cur; l.cur = null; l.give(null); r.done(cancelOf(r)); }
  const gone = queue.filter(mine);
  queue.splice(0, queue.length, ...queue.filter((r) => !mine(r)));
  gone.forEach((r) => r.done(cancelOf(r)));
  pump();
}

export function appDialog(o: DialogOptions): Promise<number> {
  return new Promise((done) => {
    if (layers.length) { queue.push({ ...o, done }); pump(); return; }
    // Host가 없으면 기본 경고창으로 — 창이 영영 안 떠서 흐름이 멈추는 것보다 낫다
    const cancel = o.buttons.findIndex((b) => b.kind === 'cancel');
    Alert.alert(o.title, o.msg, o.buttons.map((b, i) => ({
      text: b.text, style: b.kind === 'cancel' ? 'cancel' : b.kind === 'destructive' ? 'destructive' : 'default', onPress: () => done(i),
    })), { cancelable: o.dismissable !== false && cancel >= 0, onDismiss: () => done(cancel) });
  });
}

// 흐림 띠 색 — 'transparent'(검정 투명)로 섞으면 밝은 카드에서 회색 띠가 생겨 같은 색의 알파 0을 쓴다.
// 카드색이 rgba(…)(한배 rgba(255,255,255,.97))면 예전 코드가 'transparent'(검정 투명)로 빠져 라이트에서 회색 막대가 됐다(11-13 한배 3차) — 헥스·rgb(a) 모두 같은 색의 알파 0으로.
const rgba = (h: string, a: number) => {
  if (a) return h;
  const x = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/i.exec(h);
  if (x) return `rgba(${parseInt(x[1], 16)},${parseInt(x[2], 16)},${parseInt(x[3], 16)},0)`;
  const r = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(h);
  return r ? `rgba(${r[1]},${r[2]},${r[3]},0)` : 'transparent';
};
const LIGHT: Palette = { card: '#FFFFFF', text: '#1C1C1E', sub: '#6C6C70', fill: 'rgba(120,120,128,0.16)', red: '#D70015' };
const DARK: Palette = { card: '#2C2C2E', text: '#FFFFFF', sub: '#AEAEB2', fill: 'rgba(120,120,128,0.32)', red: '#D63A2F' };

export function AppDialogHost(props: Look) {
  const [cur, setCur] = useState<Req | null>(null);
  const [, setTick] = useState(0);
  const dark = useColorScheme() === 'dark';
  const win = useWindowDimensions();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const box = useRef({ h: 0, c: 0, y: 0, flashed: null as Req | null, of: null as Req | null });
  // 글 칸 아래에 더 읽을 글이 남았는지 — 남았으면 칸 아래 끝을 카드색으로 흐리게(iOS 26 스크롤 가장자리 효과와 같은 뜻, 11-13 한배 AX5 ru 본문이 중간에서 끊겨 보임)
  // 띠를 켠 창(요청)을 기억한다 — 참·거짓 하나로 두고 cur가 바뀔 때 effect로 끄면, 창이 열린 직후의 레이아웃 판정(참)을 effect가 뒤에서 덮어
  // 첫 화면에 띠가 안 보였다(11-13 알롱 de AX5 계정 삭제 창). 창마다 다른 값이라 이전 창의 띠도 남지 않는다.
  const [moreFor, setMoreFor] = useState<Req | null>(null);
  // 키보드가 올라오면 그 높이만큼 덮개 아래를 띄워 카드를 키보드 위 가운데로 — 창 안 입력 칸(수량·이름)을 누르면 키보드가 단추를 가렸다(11-30 맵나이츠).
  const [kb, setKb] = useState(0);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const show = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) => setKb(e.endCoordinates.height));
    const hide = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setKb(0));
    return () => { show.remove(); hide.remove(); };
  }, []);
  const me = useRef<Layer>({ look: props, cur: null, give: setCur, redraw: () => setTick((n) => n + 1) }).current;
  me.look = props;
  useEffect(() => {
    // 새 층이 위에 붙으면 아래 층에 떠 있던 창은 가려지므로 줄 맨 앞으로 되돌려 이 층에서 다시 띄운다
    for (const l of layers) if (l.cur) { queue.unshift(l.cur); l.cur = null; l.give(null); }
    layers.push(me);
    pump();
    return () => {
      const i = layers.indexOf(me);
      if (i >= 0) layers.splice(i, 1);
      // 떠 있던 창을 되돌릴 땐 아래 층에서 바로 띄우지 않고 시트가 다 내려간 뒤에 — 시트가 내려가는 중에 아래 Host가 Modal을 올리면
      // 네이티브 표시가 어긋나 창은 안 보이고 투명 덮개만 남아 모든 터치가 막혔다(11-26 알롱 1.0.0 DLG-02, 딥 링크가 처리방침 시트를 걷을 때).
      // 시트 내림(약 0.35~0.5초)보다 넉넉히 0.6초. 그사이 다른 층이 붙거나 새 요청이 오면 그쪽 pump가 먼저 띄운다.
      if (me.cur) { queue.unshift(me.cur); me.cur = null; setTimeout(pump, 600); } else pump();
    };
  }, [me]);
  // 제목 하이픈 판정은 창(요청)마다 — 훅은 일찍 돌아가기 전에 불러야 해서 여기서(cur 없으면 빈 글).
  const shyTitle = useShyTitle(cur ? shown(cur.title) : '', cur);
  if (!cur) return null;
  const look: Look = { ...layers[0]?.look, ...Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined)) };
  const pick = (i: number) => {
    if (me.cur !== cur) return;
    me.cur = null;
    setCur(null);
    cur.done(i);
    pump();
  };
  const cancel = cur.buttons.findIndex((b) => b.kind === 'cancel');
  const closable = cur.dismissable !== false && cancel >= 0;
  const c = dark ? { ...DARK, ...look.colors?.dark } : { ...LIGHT, ...look.colors?.light };
  // 두 단추 글이 반 폭 한 줄에 안 들면 위아래로 쌓는다 — 한 줄에 맞추려 글자만 줄이면 옆 단추와 크기가 크게 달라졌다(11-13 주량체커 de AX5 'Verbindung trennen' 절반 크기).
  // iOS 경고창과 같은 규칙. 폭은 글자 수로 어림(제목과 같은 WIDE, 그 밖 0.6em), 글자 크기는 단추 상한 1.5배까지의 실제 배율.
  const half = (Math.min(win.width - 48, 400) - 40 - 10) / 2 - 24;
  const btnPx = 17 * Math.min(Math.max(win.fontScale || 1, 1), 1.5);
  const fitsHalf = (t: string) => { let em = 0; for (const ch of t.replace(/[\u00AD\u2060]/g, '')) em += WIDE.test(ch) ? 1 : 0.6; return em * btnPx <= half; };
  // 큰 글씨(AX, 배율 1.6 이상)에선 단추 글을 막지 않는다 — iOS 경고창처럼 늘 세로로 쌓고 글이 커지면 줄을 바꾼다(12-01 종인님 '정석대로', ihwa-design 큰 글씨 ⑦ — 응원석 제안).
  const ax = (win.fontScale || 1) >= 1.6;
  const stack = ax || !!look.stack || cur.buttons.length > 2 || (cur.buttons.length === 2 && !cur.buttons.every((b) => fitsHalf(shown(b.text))));
  // 세로일 때 취소는 맨 아래로(누른 순번은 원래 순번 그대로 돌려준다)
  const order = cur.buttons.map((b, i) => ({ b, i }));
  // 제목 칸 폭: 카드(화면 − 좌우 24, 최대 400) − 카드 안쪽 20×2 − 제목 안쪽 8×2, 제목 띠면 띠 안쪽 32×2(띠는 카드 안쪽 여백을 넘어 그림)
  const cardW = Math.min(win.width - 48, 400) - (look.frame ? 4 : 0);
  const titleW = look.titleBand ? cardW - 64 : cardW - 56;
  const titleText = shown(cur.title);
  const bandSize = StyleSheet.flatten(look.titleBand?.textStyle)?.fontSize ?? 19; // 제목 띠 기본 글자는 그대로 19 굵게(12-24 HIG 제안은 띠 없는 창만 — 띠는 맵나이츠 장식 창)
  const mul = titleMul(titleText, look.titleBand ? bandSize : TITLE_PT, titleW);
  // 하이픈은 실제 줄 나눔을 본 뒤에만(useShyTitle) — 창마다 기억해 이전 창 판정이 남지 않게(moreFor와 같은 방식)
  const titleDraw = shyTitle.text;
  const onTitleLayout = shyTitle.onTextLayout;
  // 본문은 줄이지 않되 제목보다 커지지 않게 — 긴 낱말 때문에 제목 상한이 낮아지면 회색 본문이 제목보다 커져 위계가 뒤집혔다(11-13 차곡 AX5 ru).
  // 애플 경고창의 제목(headline)·본문(footnote) AX5 크기 비 0.83을 지킨다.
  const msgMul = Math.min(2, Math.max(1, (0.83 * (look.titleBand ? bandSize : TITLE_PT) * mul) / 15));
  const innerR = Math.max(0, (look.radius ?? 28) - (look.frame ? 2 : 0));
  // 글이 칸보다 길면 열릴 때 스크롤 표시를 한 번 보여 준다 — 잘린 게 아니라 밀면 읽힌다는 표시(애플 flashScrollIndicators 권장, 11-13 맵나이츠 AX5 ru 본문 6줄째에서 끊겨 보임).
  const edge = () => { const b = box.current; if (b.of !== cur) { b.of = cur; b.y = 0; } const m = b.h > 0 && b.c > b.h + 1 && b.y + b.h < b.c - 1; setMoreFor(m ? cur : null); };
  // 띠는 본문 한 줄 높이의 0.8배 — 20pt 고정이면 큰 글씨에서 줄 사이 빈칸만 덮어 '더 있다'가 안 보였다(11-13 응원석 ru AX5, 다음 줄이 경계 밖에 딱 걸릴 때). 마지막 보이는 줄이 흐려져 줄 위치와 상관없이 보인다.
  const fadeH = Math.max(20, Math.round(20 * Math.min(Math.max(win.fontScale || 1, 1), msgMul) * 0.8));
  const flash = () => { const b = box.current; if (b.flashed !== cur && b.h > 0 && b.c > b.h + 1) { b.flashed = cur; setTimeout(() => scroll.current?.flashScrollIndicators(), 250); } };
  if (stack) order.sort((x, y) => Number(x.b.kind === 'cancel') - Number(y.b.kind === 'cancel'));
  return (
    <Modal transparent animationType="fade" visible onRequestClose={() => { if (closable) pick(cancel); }}>
      <Pressable style={[st.scrim, kb > 0 && { paddingBottom: kb }]} onPress={() => closable && pick(cancel)} accessible={false}>
        <Pressable style={[st.card, { backgroundColor: c.card }, look.radius != null && { borderRadius: look.radius }, look.titleBand && { paddingTop: 0 }, look.frame ? { borderWidth: 2, borderColor: look.frame.border } : dark && st.cardDark]} accessible={false} accessibilityViewIsModal>
          <DialogFrame look={look} />
          {/* 큰 글씨(AX)를 줄이지 않는다 — 글이 길면 이 칸만 스크롤하고 버튼은 늘 보인다(iOS 기본 경고창과 같음, ihwa-design '큰 글씨'). */}
          {/* 제목 띠는 카드 좌우 안쪽 여백을 넘어 그려야 해서 글 칸을 여백만큼 넓힌다(ScrollView가 넘친 곳을 자르므로). */}
          <ScrollView ref={scroll} onLayout={(e) => { box.current.h = e.nativeEvent.layout.height; flash(); edge(); }} onContentSizeChange={(_, h) => { box.current.c = h; flash(); edge(); }} onScroll={(e) => { box.current.y = e.nativeEvent.contentOffset.y; edge(); }} onScrollEndDrag={(e) => { box.current.y = e.nativeEvent.contentOffset.y; edge(); }} onMomentumScrollEnd={(e) => { box.current.y = e.nativeEvent.contentOffset.y; edge(); }} scrollEventThrottle={32} style={[st.body, look.titleBand && st.bodyWide]} contentContainerStyle={[st.bodyIn, look.titleBand && st.bodyInWide]} bounces={false}>
            {/* 글 칸이 터치 응답권을 받아야 바깥 카드 Pressable이 스크롤을 가로채지 않는다(11-12 알롱 AX5 es·fr·ru·tr 실측 — 감싸지 않으면 밀어도 안 움직임). */}
            <View onStartShouldSetResponder={() => true}>
              {look.titleBand ? (
                <View style={[st.band, { borderTopLeftRadius: innerR, borderTopRightRadius: innerR }, { backgroundColor: look.titleBand.from, borderTopColor: look.titleBand.topLight ?? look.titleBand.line, borderBottomColor: look.titleBand.bottomLine ?? look.titleBand.line }]}>
                  {look.titleBand.back
                    ? <View pointerEvents="none" style={st.fill}>{look.titleBand.back()}</View>
                    : <View pointerEvents="none" style={[st.fill, { top: '50%', backgroundColor: look.titleBand.to }]} />}
                  <View pointerEvents="none" style={[st.diamond, { left: 18, backgroundColor: look.titleBand.line }]} />
                  <View pointerEvents="none" style={[st.diamond, { right: 18, backgroundColor: look.titleBand.line }]} />
                  <Text style={[st.title, st.bandTitle, { color: look.titleBand.text }, look.titleBand.textStyle]} accessibilityRole="header" accessibilityLabel={spoken(titleText)} lineBreakStrategyIOS="hangul-word" maxFontSizeMultiplier={mul} onTextLayout={onTitleLayout}>{titleDraw}</Text>
                </View>
              ) : (
                <Text style={[st.title, { color: c.text }, st.titleLh]} accessibilityRole="header" accessibilityLabel={spoken(titleText)} lineBreakStrategyIOS="hangul-word" maxFontSizeMultiplier={mul} onTextLayout={onTitleLayout}>{titleDraw}</Text>
              )}
              {!!cur.msg && <Text style={[st.msg, { color: c.sub }]} accessibilityLabel={spoken(shown(cur.msg))} lineBreakStrategyIOS="hangul-word" maxFontSizeMultiplier={msgMul}>{shown(cur.msg)}</Text>}
              {cur.body != null && <View style={st.extra}>{cur.body}</View>}
            </View>
          </ScrollView>
          {moreFor === cur && <View pointerEvents="none" style={[st.fade, { height: fadeH, marginTop: -fadeH, experimental_backgroundImage: `linear-gradient(180deg, ${rgba(c.card, 0)} 0%, ${rgba(c.card, 1)} 100%)` }]} />}
          <View style={[st.row, stack && st.stack]}>
            {order.map(({ b, i }) => {
              const k = b.kind ?? 'primary';
              const bl = look.buttons?.[k];
              const bg = bl?.bg ?? (k === 'cancel' ? c.fill : k === 'destructive' ? c.red : look.accent ?? '#0066D6'); // 기본 파랑: 흰 17pt 단추 글자는 WCAG 큰 글자(18.66px) 아님 → 4.5:1 필요, #007AFF 4.02 → #0066D6 5.42(11-19 한배)
              const fg = bl?.fg ?? (k === 'cancel' ? c.text : k === 'destructive' ? '#FFFFFF' : look.onAccent ?? '#FFFFFF');
              return (
                <Pressable key={i} onPress={() => pick(i)} disabled={!!b.disabled} accessibilityRole="button" accessibilityLabel={spoken(shown(b.text))} accessibilityState={{ disabled: !!b.disabled }} style={({ pressed }) => [st.btn, !stack && st.btnFlex, { backgroundColor: bg, opacity: b.disabled || b.dim ? (pressed && !b.disabled ? 0.3 : 0.4) : pressed ? 0.7 : 1 }, bl?.radius != null && { borderRadius: bl.radius }, bl?.border != null && { borderWidth: 1, borderColor: bl.border }, bl?.back && { overflow: 'hidden' }]}>
                  {({ pressed }) => (<>
                  {bl?.back && <View pointerEvents="none" style={st.fill}>{bl.back(pressed)}</View>}
                  {ax
                    ? <Text style={[st.btnText, st.btnTextAx, { color: fg, fontWeight: k === 'cancel' ? '600' : '700' }]} maxFontSizeMultiplier={2} lineBreakStrategyIOS="hangul-word">{shown(b.text)}</Text>
                    : <Text style={[st.btnText, { color: fg, fontWeight: k === 'cancel' ? '600' : '700' }]} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.5}>{shown(b.text)}</Text>}
                  </>)}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
      {look.overlay?.()}
      {look.aboveLayer && <View pointerEvents="box-none" style={st.fill}>{look.aboveLayer()}</View>}
    </Modal>
  );
}

const st = StyleSheet.create({
  scrim: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, backgroundColor: 'rgba(0,0,0,0.4)' },
  card: { width: '100%', maxWidth: 400, maxHeight: '85%', borderRadius: 28, borderCurve: 'continuous', paddingTop: 24, paddingHorizontal: 20, paddingBottom: 20, shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 20, shadowOffset: { width: 0, height: 8 } },
  // 테두리만큼 안쪽 여백을 줄여 글 칸 폭을 라이트와 같게 — 1px쯤 좁아 ru 제목이 다크에서만 하이픈 셋으로 꺾였다(11-13 한배)
  cardDark: { borderWidth: StyleSheet.hairlineWidth * 2, borderColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 20 - StyleSheet.hairlineWidth * 2 }, // 다크에선 카드가 배경과 붙어 테두리
  body: { flexGrow: 0, flexShrink: 1 },
  fade: { height: 20, marginTop: -20 },
  bodyIn: { flexGrow: 0 },
  extra: { marginTop: 12 },
  bodyWide: { marginHorizontal: -20 },
  bodyInWide: { paddingHorizontal: 20 },
  title: { fontSize: TITLE_PT, fontWeight: '600', textAlign: 'center', paddingHorizontal: 8 },
  titleLh: { lineHeight: 22 }, // 제목 띠(bandTitle)는 줄 높이를 고정하지 않으므로 띠 없는 제목에만
  msg: { fontSize: 15, lineHeight: 20, textAlign: 'center', marginTop: 8, paddingHorizontal: 8 },
  row: { flexDirection: 'row', gap: 10, marginTop: 20 },
  stack: { flexDirection: 'column' },
  btn: { minHeight: 44, borderRadius: 22, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  btnFlex: { flex: 1 },
  btnTextAx: { textAlign: 'center', paddingVertical: 10 },
  btnText: { fontSize: 17 },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  orn: { position: 'absolute', width: 14, height: 14 },
  ornH: { position: 'absolute', width: 14, height: 2 },
  ornV: { position: 'absolute', width: 2, height: 14 },
  band: { marginHorizontal: -20, paddingVertical: 9, paddingHorizontal: 32, borderTopWidth: 1, borderBottomWidth: 1, overflow: 'hidden', justifyContent: 'center' },
  bandTitle: { paddingHorizontal: 0, fontSize: 19, fontWeight: '700' }, // 줄 높이 고정 금지 — 24 고정이면 AX5에서 띠 글자 위아래가 잘렸다(11-30 맵나이츠), 띠 없는 제목처럼 글자 크기를 따라감
  diamond: { position: 'absolute', top: '50%', marginTop: -3.5, width: 7, height: 7, transform: [{ rotate: '45deg' }] },
});
