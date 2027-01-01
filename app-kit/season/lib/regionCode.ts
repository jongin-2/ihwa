// 언어 태그 → 지역 코드(순수 함수 — 단위 시험용). 'ko-KR'·'en_US'·'zh-Hant-TW'·'zh-Hans-CN@calendar=chinese' 꼴에서 끝 두 글자 지역을 뽑는다.
export function regionOf(tags: string[]): string | null {
  for (const t of tags) {
    const m = /^[A-Za-z]{2,3}(?:[-_][A-Za-z]{4})?[-_]([A-Za-z]{2})(?:$|[-_@.])/.exec(t);
    if (m) return m[1].toUpperCase();
  }
  return null;
}
