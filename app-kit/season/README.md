# 시즌 아이콘 공용 원본

시즌에 앱 아이콘이 저절로 바뀌는 기능을 새로 넣는 앱이 복사해 쓴다. 기획 기준은 코어 `season_brief.md`.

- `lib/season.ts`: 날짜표와 판정(알롱 원본, 다른 파일에 기대지 않음). 시험은 `lib/__checks__/season.check.ts`.
- `lib/regionCode.ts`, `lib/seasonRegion.ts`: 기기 지역 읽기(한배 원본). `seasonRegion.ts`의 `./i18n/device`는 앱마다 있는 것으로 바꾼다. `AppleLocale`의 `@rg=krzzzz`(언어 지역과 기기 지역이 다를 때)를 먼저 본다. 시험 `lib/__checks__/regionCode.check.ts`.
- `season-icon/`: 아이콘을 바꾸는 네이티브 모듈(한배 원본). 앱의 `modules/season-icon/`에 둔다. Android는 로그인·권한 창 도중에 바꾸면 앱이 닫히므로 `SeasonIconModule.kt`의 거르는 부분을 빼지 않는다. 패키지 이름 등 앱 값은 복사한 뒤 확인한다.
- 그림을 빌드에 넣는 플러그인은 앱마다 그림 꼴이 달라 두지 않는다. 한배(.icon)나 알롱(appiconset)의 `plugins/withSeasonIcons.js`를 본다.
- 차곡·응원석도 React Native(Expo) 앱이라 위 파일을 그대로 쓴다. Expo 판이 서로 다르니 모듈은 복사한 뒤 그 앱에서 빌드해 확인한다.

알롱과 한배는 이미 넣은 코드를 그대로 쓴다. 날짜표가 바뀌면 이 원본을 고치고 쓰는 앱에 모두 알린다. 커밋 검사에서 글자 대조는 하지 않는다.
