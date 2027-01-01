// 시즌 앱 아이콘 바꾸기(prd/season/spec.md) — 그림은 앱에 미리 다 넣어 두고(plugins/withSeasonIcons.js) 이름만 고른다.
// iOS: setAlternateIconName — 앱이 활성일 때만, 지금 아이콘과 다를 때만 부른다(시스템 알림 창은 iOS가 띄움). Android: 앱이 뒤로 갈 때 런처 이름표(activity-alias)를 바꾼다.
import { requireOptionalNativeModule } from 'expo';

type Native = { set(name: string): void; systemLocales?(): string[] };
const M = requireOptionalNativeModule<Native>('SeasonIcon');

/** name = 시즌 이름, 평소 아이콘은 '' */
export function setSeasonIcon(name: string): void { try { M?.set(name); } catch {} }

/** Android 기기 언어 목록(앱별 언어를 뺀 것) — 지역 읽기(seasonRegion.ts)에 쓴다. iOS와 모듈이 없는 빌드는 빈 목록 */
export function systemLocales(): string[] { try { return M?.systemLocales?.() ?? []; } catch { return []; } }
