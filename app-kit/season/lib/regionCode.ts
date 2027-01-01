// 언어 태그 → 지역 코드(순수 함수 — 단위 시험용). 'ko-KR'·'en_US'·'zh-Hant-TW'·'zh-Hans-CN@calendar=chinese' 꼴에서 지역을 뽑는다.
// 언어에 지역이 붙고(영어(영국)) 기기 지역은 따로면 iOS AppleLocale이 'en_GB@rg=krzzzz'로 온다 — 덧붙은 rg가 진짜 기기 지역이라 먼저 본다.
// 'en-GB-u-rg-krzzzz'는 같은 뜻의 BCP 47 꼴, Java Locale.toString()은 'en_GB_#u-rg-krzzzz'·'zh_TW_#Hant_u-rg-krzzzz'로 적는다.
export function regionOf(tags: string[]): string | null {
  for (const t of tags) {
    const m = /[@;]rg=([A-Za-z]{2})zzzz/i.exec(t)
      ?? /[-_#]u-(?:.*-)?rg-([A-Za-z]{2})zzzz/i.exec(t)
      ?? /^[A-Za-z]{2,3}(?:[-_][A-Za-z]{4})?[-_]([A-Za-z]{2})(?:$|[-_@.])/.exec(t);
    if (m) return m[1].toUpperCase();
  }
  return null;
}
