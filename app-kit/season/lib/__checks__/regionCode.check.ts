// 지역 코드 뽑기 시험 — 첫 줄은 iOS 26.5 시뮬레이터에서 잰 값(지역 대한민국, 언어 English (UK)), 나머지는 만든 값.
import { regionOf } from '../regionCode';
let bad = 0;
for (const [tags, want] of [
  [['en_GB@rg=krzzzz'], 'KR'],
  [['zh-Hant_HK@calendar=gregorian;rg=krzzzz'], 'KR'], [['en_GB@rg=uszzzz;calendar=buddhist'], 'US'],
  [['en_GB_#u-rg-krzzzz'], 'KR'], [['zh_TW_#Hant_u-rg-krzzzz'], 'KR'], [['zh_TW_#Hant'], 'TW'], [['th_TH_TH_#u-nu-thai'], 'TH'],
  [['en-GB-u-rg-krzzzz'], 'KR'], [['en-GB-u-ca-buddhist-rg-krzzzz'], 'KR'],
  [['ko_KR'], 'KR'], [['en_KR'], 'KR'], [['en-US'], 'US'], [['zh-Hant-TW'], 'TW'], [['zh-Hans-CN@calendar=chinese'], 'CN'], [['en_GB'], 'GB'],
  [['en'], null], [['zh-Hant'], null], [[], null], [['en', 'ko-KR'], 'KR'],
] as [string[], string | null][]) {
  const got = regionOf(tags);
  console.log(`${got === want ? '맞음' : '다름'} ${tags.join(', ') || '빈 목록'} = ${want}${got === want ? '' : ` (나온 값 ${got})`}`);
  if (got !== want) bad++;
}
process.exit(bad ? 1 : 0);
