# 시즌 아이콘 공용 원본

시즌에 앱 아이콘이 저절로 바뀌는 기능을 새로 넣는 앱이 복사해 쓴다. 기획 기준은 코어 `season_brief.md`.

- `lib/season.ts`: 날짜표와 판정(알롱 원본, 다른 파일에 기대지 않음). 시험은 `lib/__checks__/season.check.ts`.
- `lib/regionCode.ts`, `lib/seasonRegion.ts`: 기기 지역 읽기(한배 원본). `seasonRegion.ts`의 `./i18n/device`는 앱마다 있는 것으로 바꾼다. `AppleLocale`의 `@rg=krzzzz`(언어 지역과 기기 지역이 다를 때)를 먼저 본다. Android는 앱별 언어를 바꿔도 지역이 안 바뀌게 `season-icon`의 `systemLocales()`를 먼저 읽는다(한배 에뮬레이터 확인 01-02, 기기 언어가 en-US면 미국으로 보는 한계는 남음). 시험 `lib/__checks__/regionCode.check.ts`.
- `season-icon/`: 아이콘을 바꾸는 네이티브 모듈(한배 원본). 앱의 `modules/season-icon/`에 둔다. Android는 로그인·권한 창 도중에 바꾸면 앱이 닫히므로 `SeasonIconModule.kt`의 거르는 부분을 빼지 않는다. 패키지 이름 등 앱 값은 복사한 뒤 확인한다.
- 그림을 빌드에 넣는 플러그인은 앱마다 그림 꼴이 달라 두지 않는다. 한배(.icon)나 알롱(appiconset)의 `plugins/withSeasonIcons.js`를 본다. Android에서 알림·위젯 링크로 화면을 여는 앱은 실제 화면 Activity의 `onNewIntent`에서 `super`보다 먼저 `setIntent(intent)`를 부른다(시스템이 프로세스만 끈 뒤 누르면 Expo와 RN이 링크를 버려 홈이 열림, 한배 abeba04d).
- 차곡·응원석도 React Native(Expo) 앱이라 위 파일을 그대로 쓴다. Expo 판이 서로 다르니 모듈은 복사한 뒤 그 앱에서 빌드해 확인한다.

알롱과 한배는 이미 넣은 코드를 그대로 쓴다. 날짜표가 바뀌면 이 원본을 고치고 쓰는 앱에 모두 알린다. 커밋 검사에서 글자 대조는 하지 않는다.
