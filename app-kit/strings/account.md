# 계정 공용 문구 — 두 유형(전역 CLAUDE.md 9절)

계정이 있는 앱은 아래 두 유형 중 앱에 맞는 것을 글자 그대로 쓴다(10-21 종인님 — 알롱이 계정 삭제로 가며 두 갈래로 나눔).
- **① 기록 연결**(주량체커·차곡): 계정은 기록을 백업하고 옮기는 수단, 기록의 주인은 기기. 메뉴 '연결 / 연결 해제' — 해제하면 기록은 이 기기에만 남고 서버 사본과 계정을 지운다.
- **② 계정 생성**(알롱·한배·맵나이츠): 계정이 서버에 남는 정체성(순위·알롱 번호, 출시 뒤 친구·크루·거래소), 게스트도 처음부터 서버에 저장. 메뉴는 '계정 삭제' 하나(연결 해제·데이터 초기화를 합침, 게스트·연결 계정 모두) — 서버는 14일 유예 뒤 영구 삭제, 이 기기는 바로 새 알로. 연결 계정만 14일 안에 다시 로그인하면 되돌릴 수 있고 게스트는 되돌릴 수 없다. 애플·구글 연결은 누르는 순간 끊는다. 한배는 게스트 계정이 없다(로그인 전엔 보기만, 서버 저장 없음) — `delBodyGuest`를 쓰지 않고, 앱마다 다른 `delBodyLinked`·`logoutBody`만 맨 아래 '한배 몫' 표를 쓴다(10-23). 맵나이츠도 게스트가 있다(11-22 종인님 — 채팅 쓰기·거래소는 계정 연결 뒤, Apple·Google 연결은 설정 '계정 연결') — 게스트 삭제는 `맵나이츠 delBodyGuest`, 맨 아래 '맵나이츠 몫' 표(11-11).

'연결 전 설정 줄'은 두 유형 공통(게스트가 애플·구글을 연결하는 줄). 앱에 넣을 땐 이 표를 복사하고, 고칠 땐 이 파일부터 고친 뒤 세 앱에 알린다. 번역 원본은 차곡 1.0.0(10-17, 57efabf) — '기록' 낱말은 주량체커 연결 해제 번역과 같게.

## 공통 — 연결 전 설정 줄 — 제목 / 보조 줄

| 언어 | 제목 | 보조 줄 |
|---|---|---|
| ko | 계정 연결 | 기기를 바꿔도 기록이 이어져요 |
| en | Connect Account | Keep your records when you change devices |
| ja | アカウント連携 | デバイスを替えても記録が引き継がれます |
| zh-Hans | 连接账号 | 换设备也能保留记录 |
| zh-Hant | 連接帳號 | 換裝置也能保留紀錄 |
| es | Conectar cuenta | Conserva tus registros al cambiar de dispositivo |
| pt | Conectar conta | Mantenha seus registros ao trocar de dispositivo |
| de | Konto verbinden | Deine Einträge bleiben beim Geräte­wechsel erhalten |
| fr | Connecter un compte | Gardez vos enregis­trements en changeant d’appareil |
| it | Collega account | Mantieni i dati quando cambi dispositivo |
| ru | Подклю­чить аккаунт | Записи сохранятся при смене устройства |
| tr | Hesap bağla | Cihaz değiştirseniz de kayıtlarınız kalır |
| id | Hubungkan akun | Catatan tetap ada saat ganti perangkat |
| vi | Kết nối tài khoản | Đổi thiết bị vẫn giữ được ghi chép |
| nl | Account koppelen | Je logs blijven bewaard als je van apparaat wisselt |
| pl | Połącz konto | Zachowaj wpisy po zmianie urządzenia |
| sv | Anslut konto | Dina poster följer med när du byter enhet |
| th | เชื่อมต่อบัญชี | เปลี่ยนอุปกรณ์ก็ยังมีบันทึกเหมือนเดิม |
| cs | Připojit účet | Záznamy zůstanou i po výměně zařízení |
| uk | Підклю­чити обліковий запис | Записи збережуться після зміни пристрою |

시트 제목은 위 '제목'과 같다. 시트 안 설명 줄은 두지 않는다.

독일어 보조 줄 'Geräte­wechsel', 러시아어 제목 'Подклю­чить', 우크라이나어 제목 'Підклю­чити', 프랑스어 보조 줄 'enregis­trements'(10-21 주량체커 fd17c8e, AX5에서 'Подключи/ть' 등으로 꺾이던 것)에는 소프트 하이픈(U+00AD, 꺾일 때만 '-'가 보임)이 들어 있다 — 가장 큰 글씨에서 'Gerätewechse/l'처럼 단어 중간이 꺾이던 것(10-21 주량체커 49c08ee 등). 눈에 안 보이니 손으로 옮겨 적지 말고 이 파일에서 복사하고, `grep -c $'\u00ad'`로 들어갔는지 확인한다.

중국어 낱말(10-20 코어 — 공용 표·주량체커·차곡이 이미 쓰는 쪽): 로그인 계정은 zh-Hans '账号'·zh-Hant '帳號', 연결은 '连接'·'連接'. '账户/帳戶'는 차곡에서 적금 '계좌' 뜻이라 계정에 쓰지 않고, '連結'도 쓰지 않는다. 같은 화면의 계정 충돌·연결 해제·밀려남 문구도 이 낱말로.

## ① 기록 연결 — 연결 해제 확인 창

| 언어 | 제목 | 본문 |
|---|---|---|
| ko | 연결을 해제할까요? | 기록은 이 기기에만 남고 계정은 지워요. 다시 로그인이 필요해요. |
| en | Disconnect your account? | Your records stay only on this device and your account is deleted. You’ll need to sign in again. |

다른 언어는 주량체커 저장소 strings.ts·i18n/*.ts의 disconnectBody가 원본이다(차곡·알롱은 그 낱말을 따름). '폰'이 아니라 '기기'로 쓴다(10-20 종인님 — 알롱 계정 불러오기를 '이 기기'로 통일한 뒤 세 앱 모두, 같은 앱의 다른 안내(계정 충돌 등)도 같이): de Gerät, es·it·pt dispositivo, fr appareil, ja デバイス, zh-Hans 设备, zh-Hant 裝置, ru устройство, tr cihaz, id perangkat, vi thiết bị(알롱 cc5d84f 기준). 연결 전 줄도 '기기를 바꿔도'로 맞췄다(같은 날 종인님 "폰이 아닌 태블릿 등에서도 동작할 수 있으니 기기로 맞추는거야" — 앱 화면 문구는 '폰' 대신 '기기'). 스토어 설명의 '폰을 바꿔도'는 마케팅 문구라 이 표 밖(각 앱 출시 정보 확인 때 따로). 연결 전 줄의 nl·pl·sv·th·cs·uk 6개 언어는 주량체커 번역(10-17 추가).

낱말 기준(10-21 종인님 "언어는 보편적인거로, 너가 조사해"): 번체 '기록'(명사)은 紀錄 — 대만 법률 통일 용자(명사 紀錄·동사 記錄) — 연결 해제 본문 '紀錄只會留在此裝置…'도 같음(주량체커 원본 zhHant.ts 함께 고침). 이탈리아어 보조 줄은 'dati' — 기기 바꿀 때 '데이터 옮기기'(trasferire i dati)가 일반 표현, 'registri'는 장부 느낌. 독일어 '계정'은 Konto 유지 — 표준어이고 구글·주량체커·차곡이 Konto(애플만 Account).

### ① 연결 실패 — offline / serverFailed

로그인·연결이 실패하면 원인으로 두 갈래만 나눈다(11-01 종인님 "새 문구로 나눠"·"주량체커처럼 맞춰" — 한배 fe2e459 장애 전파). 인터넷이 없을 때(Firestore unavailable·network-request-failed 등 연결 오류)만 `offline`, 그 밖(인증은 됐는데 서버가 429·5xx 등으로 거절)은 `serverFailed`. 원본은 주량체커 strings.ts·i18n/*.ts(2908a4c), nl·sv `offline`은 앱에서 긴 낱말 줄바꿈용 보이지 않는 하이픈(U+00AD)을 넣어 둠.

| 언어 | offline | serverFailed |
|---|---|---|
| ko | 인터넷 연결이 필요해요 | 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요. |
| en | Internet connection required | Couldn’t connect. Please try again later. |
| de | Internetverbindung erforderlich | Verbindung nicht möglich. Bitte versuch es später noch mal. |
| es | Se necesita conexión a internet | No se pudo conectar. Inténtalo de nuevo más tarde. |
| fr | Une connexion internet est nécessaire | Impossible de connecter. Veuillez réessayer plus tard. |
| id | Perlu koneksi internet | Gagal menghubungkan. Coba lagi nanti. |
| it | È necessaria una connessione internet | Impossibile collegare. Riprova più tardi. |
| ja | インターネット接続が必要です | 連携できませんでした。しばらくしてからもう一度お試しください。 |
| pt | É necessária uma conexão com a internet | Não foi possível conectar. Tente novamente mais tarde. |
| ru | Нужно подключение к интернету | Не удалось подключить. Попробуйте позже. |
| tr | İnternet bağlantısı gerekiyor | Bağlanamadı. Lütfen daha sonra tekrar deneyin. |
| vi | Cần có kết nối mạng | Không kết nối được. Vui lòng thử lại sau. |
| zhHans | 需要网络连接 | 无法连接，请稍后再试。 |
| zhHant | 需要網路連線 | 無法連接，請稍後再試。 |
| nl | Internetverbinding vereist | Koppelen is mislukt. Probeer het later opnieuw. |
| pl | Wymagane połączenie z internetem | Nie udało się połączyć. Spróbuj ponownie później. |
| sv | Internetanslutning krävs | Det gick inte att ansluta. Försök igen senare. |
| th | ต้องเชื่อมต่ออินเทอร์เน็ต | เชื่อมต่อไม่สำเร็จ ลองอีกครั้งในภายหลัง |
| cs | Je potřeba připojení k internetu | Připojení se nepodařilo. Zkus to později znovu. |
| uk | Потрібне підключення до інтернету | Не вдалося підключити. Спробуйте пізніше. |

### ① 연결 해제 실패 — disconnectFailed

원인(인터넷 끊김·서버 장애·한도 429·5xx)을 단정하지 않는 문구 하나로 쓴다(11-01 종인님 "주량체커 문구로 통일해" — 차곡의 '인터넷 연결을 확인하세요'가 서버 장애 때도 인터넷 탓으로 읽힘, 한배 fe2e459 장애 전파에서 발견). 원본은 주량체커 strings.ts·i18n/*.ts.

| 언어 | 문구 |
|---|---|
| ko | 연결을 해제하지 못했어요. 다시 시도해 주세요. |
| en | Couldn’t disconnect. Please try again. |
| de | Verbindung konnte nicht getrennt werden. Bitte versuch es noch mal. |
| es | No se pudo desconectar. Inténtalo de nuevo. |
| fr | Impossible de déconnecter. Veuillez réessayer. |
| id | Gagal memutuskan koneksi. Coba lagi. |
| it | Impossibile scollegare. Riprova. |
| ja | 連携を解除できませんでした。もう一度お試しください。 |
| pt | Não foi possível desconectar. Tente novamente. |
| ru | Не удалось отключить. Попробуйте ещё раз. |
| tr | Bağlantı kesilemedi. Lütfen tekrar deneyin. |
| vi | Không hủy kết nối được. Vui lòng thử lại. |
| zhHans | 无法解除连接，请再试一次。 |
| zhHant | 無法解除連接，請再試一次。 |
| nl | Ontkoppelen is mislukt. Probeer het opnieuw. |
| pl | Nie udało się rozłączyć. Spróbuj ponownie. |
| sv | Det gick inte att koppla från. Försök igen. |
| th | ยกเลิกการเชื่อมต่อไม่สำเร็จ ลองอีกครั้ง |
| cs | Odpojení se nepodařilo. Zkus to znovu. |
| uk | Не вдалося відключити. Спробуйте ще раз. |

## ① 기록 연결 — 백업 경고 줄(설정 계정 카드)

원본 차곡 lib/backup-status.ts(10-30 종인님 질문 창 #412·#417 "실패할 때만·3일·짧게" — "⚠︎ 마지막 백업 3일 전"). 11-07 주량체커가 같은 것을 물어 종인님 "다른앱이랑 맞춰" → 이 절을 공통으로.
비교: Google 포토는 평소 조용하고 문제일 때만 상태를 띄운다. iOS 설정의 '백업되지 않음'도 문제일 때만 나온다.

- **보이는 때**: 연결된 채로 기록이 바뀐 뒤(처음 바뀐 시각 `pendingSince`) 서버에 한 번도 못 올린 채 **72시간**이 지났다. 기록이 안 바뀌었으면 오프라인이어도 띄우지 않는다(올릴 것이 없으니 잃을 것도 없다).
- **사라지는 때**: 한 번이라도 다 올라가면 바로(`okAt` 갱신, `pendingSince` 지움). 연결을 풀면 지우고 다음 연결은 새로 센다.
- **자리·모양**: 설정 계정 카드 안, 이메일 줄 바로 아래 한 줄. 왼쪽 `exclamationmark.triangle.fill` 12pt + 글자 작은 글씨(footnote), 둘 다 경고 주황(앱 토큰 warning — 라이트는 애플 '대비 증가' 주황 #C93400(흰 카드 5.3:1), 다크는 시스템 주황 그대로. 시스템 #FF9500은 흰 바탕 2.2:1로 작은 글 기준 4.5:1 미달 — 11-13 주량체커 비평 e106975). 누르는 동작 없음(다시 시도는 앱이 저절로 — 앱을 열 때·기록이 바뀔 때). 홈·다른 화면엔 띄우지 않는다.
- **시각**: 마지막 성공 시각(`okAt`, 성공한 적 없으면 `pendingSince`)을 상대 날짜로 — 오늘 · 어제 · N일 전(13일까지) · N주 전(8주까지) · 그 뒤는 날짜(올해가 아니면 연도), 경계는 기기 현지 자정. 상대 날짜 낱말은 앱이 이미 쓰는 것.
- **저장**: 기기 안(AsyncStorage)에만, 서버로 보내지 않는다.

| 언어 | 문구(`{ago}` = 상대 날짜) |
|---|---|
| ko | 마지막 백업 {ago} |
| en | Last backup {ago} |
| ja | 最後のバックアップ：{ago} |
| zh-Hans | 上次备份：{ago} |
| zh-Hant | 上次備份：{ago} |
| es | Última copia: {ago} |
| pt | Último backup: {ago} |
| de | Letztes Backup: {ago} |
| fr | Dernière sauvegarde : {ago} |
| it | Ultimo backup: {ago} |
| ru | Последняя копия: {ago} |
| tr | Son yedekleme: {ago} |
| id | Cadangan terakhir: {ago} |
| vi | Sao lưu gần nhất: {ago} |
| nl | Laatste back-up: {ago} |
| pl | Ostatnia kopia: {ago} |
| sv | Senaste säkerhets­kopia: {ago} |
| th | สำรองล่าสุด: {ago} |
| cs | Poslední záloha: {ago} |
| uk | Остання копія: {ago} |

nl·pl·sv·th·cs·uk는 주량체커 1.4.7(11-07, 327e1c1)이 옮김 — sv는 säkerhets와 kopia 사이 소프트 하이픈(U+00AD, sv 앱 문구 관례). 상대 날짜 낱말(오늘·어제·N일 전·N주 전) 20개 언어도 주량체커 1.4.7에 있다(14개는 차곡 낱말).

②계정 생성(알롱)은 게스트도 서버가 원본이라 다르다 — 서버 사본 올리기 실패가 6시간 이어지면 한 줄(알롱 lib/account.ts BACKUP_WARN_MS, 10-25). 한배는 서버가 원본이고 기기 백업이 없어 해당 없음.

## ② 계정 생성 — 계정 삭제(알롱)

원본은 알롱 저장소 `impl/app/src/lib/strings/settings.ts`·`notify.ts`·`i18n/*.ts`(14개 언어, 10-21 계정 삭제 구현), 결정·흐름은 `prd/settings/account-deletion.md`. 아래 표는 그 원본에서 뽑은 것 — 고칠 땐 알롱 원본과 이 파일을 함께 고친다. `${d}`는 삭제 예정일(언어별 날짜 꼴), `${p}`는 Apple·Google.

- 설정 맨 아래 빨간 한 줄 `delRow` → 확인 창 `delTitle` / 연결 계정 `delBodyLinked`·게스트 `delBodyGuest` / [취소] [`delRow`(빨강)]
- 요청 뒤 `delDoneTitle` / `delDoneBody`, 실패 `failDel` / `tryLater`, 예정일 로컬 알림(알림 허용 때만) `acctDeleted`
- 유예 중 같은 계정으로 다시 연결: `restoreTitle` / `restoreBody` / [`restoreYes`] [`restoreNow`(빨강)] [닫기]
- 다른 기기에 남은 로그인이 밀려날 때: `kickedTitle` / `kickedDeletedBody`
- 로그아웃(10-22 종인님 "계정 삭제 외에 계정 로그인 시 로그아웃도 필요해" — 연결 계정만, 게스트엔 없음): 계정 삭제 위 한 줄 `logoutRow` → 확인 창 `logoutTitle` / `logoutBody` / [취소] [`logoutRow`]. 로그아웃하면 이 기기를 비우고 첫 화면, 서버 기록은 그대로. 실패 `failLogout` / `tryLater`(서버를 거치는 앱만 — 한배는 기기 안에서만 끝나 해당 없음)

#### delRow

| 언어 | 문구 |
|---|---|
| ko | 계정 삭제 |
| en | Delete Account |
| de | Konto löschen |
| es | Eliminar cuenta |
| fr | Supprimer le compte |
| id | Hapus Akun |
| it | Elimina account |
| ja | アカウントを削除 |
| pt | Excluir conta |
| ru | Удалить аккаунт |
| tr | Hesabı sil |
| vi | Xóa tài khoản |
| zhHans | 删除账号 |
| zhHant | 刪除帳號 |

#### delTitle

| 언어 | 문구 |
|---|---|
| ko | 계정을 삭제할까요? |
| en | Delete Account? |
| de | Konto löschen? |
| es | ¿Eliminar la cuenta? |
| fr | Supprimer le compte ? |
| id | Hapus akun? |
| it | Eliminare l’account? |
| ja | アカウントを削除しますか？ |
| pt | Excluir a conta? |
| ru | Удалить аккаунт? |
| tr | Hesap silinsin mi? |
| vi | Xóa tài khoản? |
| zhHans | 要删除账号吗？ |
| zhHant | 要刪除帳號嗎？ |

#### delBodyLinked

| 언어 | 문구 |
|---|---|
| ko | 알롱과 기록이 14일 뒤(${d}) 완전히 지워져요. 그 전에 같은 ${p} 계정으로 로그인하면 되돌릴 수 있어요. 이 기기의 알롱은 바로 지워져요. |
| en | Your Allong and records will be permanently deleted in 14 days (${d}). Sign in with the same ${p} account before then to undo this. The Allong on this device is erased right away. |
| de | Dein Allong und deine Einträge werden in 14 Tagen (${d}) endgültig gelöscht. Melde dich vorher mit demselben ${p}-Konto an, um das rückgängig zu machen. Das Allong auf diesem Gerät wird sofort gelöscht. |
| es | Tu Allong y tus registros se eliminarán definitivamente en 14 días (${d}). Antes de eso, inicia sesión con la misma cuenta de ${p} para deshacerlo. El Allong de este dispositivo se elimina al instante. |
| fr | Votre Allong et vos données seront définitivement supprimés dans 14 jours (${d}). Connectez-vous avant avec le même compte ${p} pour annuler. L’Allong de cet appareil est supprimé immédiatement. |
| id | Allong dan catatan Anda akan dihapus permanen dalam 14 hari (${d}). Masuk dengan akun ${p} yang sama sebelum itu untuk membatalkan. Allong di perangkat ini langsung dihapus. |
| it | Il tuo Allong e i tuoi dati verranno eliminati definitivamente tra 14 giorni (${d}). Prima di allora, accedi con lo stesso account ${p} per annullare. L’Allong su questo dispositivo viene eliminato subito. |
| ja | Allongと記録は14日後（${d}）に完全に削除されます。それまでに同じ${p}アカウントでサインインすると取り消せます。このデバイスのAllongはすぐに削除されます。 |
| pt | Seu Allong e seus registros serão excluídos permanentemente em 14 dias (${d}). Antes disso, entre com a mesma conta ${p} para desfazer. O Allong deste dispositivo é excluído na hora. |
| ru | Ваш Allong и записи будут безвозвратно удалены через 14 дней (${d}). Чтобы отменить, войдите до этого в тот же аккаунт ${p}. Allong на этом устройстве удаляется сразу. |
| tr | Allong’unuz ve kayıtlarınız 14 gün sonra (${d}) kalıcı olarak silinir. Geri almak için o zamana kadar aynı ${p} hesabıyla giriş yapın. Bu cihazdaki Allong hemen silinir. |
| vi | Allong và ghi chép của bạn sẽ bị xóa vĩnh viễn sau 14 ngày (${d}). Hãy đăng nhập lại bằng cùng tài khoản ${p} trước đó để hoàn tác. Allong trên thiết bị này bị xóa ngay. |
| zhHans | 你的 Allong 和记录将在 14 天后（${d}）被永久删除。在此之前用同一个 ${p} 账号登录即可撤销。这台设备上的 Allong 会立即删除。 |
| zhHant | 你的 Allong 與紀錄將在 14 天後（${d}）永久刪除。在此之前用同一個 ${p} 帳號登入即可復原。此裝置上的 Allong 會立即刪除。 |

#### delBodyGuest

| 언어 | 문구 |
|---|---|
| ko | 알롱과 기록이 14일 뒤(${d}) 완전히 지워져요. 이 기기의 알롱은 바로 지워져요. 되돌릴 수 없어요. |
| en | Your Allong and records will be permanently deleted in 14 days (${d}). The Allong on this device is erased right away. This can’t be undone. |
| de | Dein Allong und deine Einträge werden in 14 Tagen (${d}) endgültig gelöscht. Das Allong auf diesem Gerät wird sofort gelöscht. Das lässt sich nicht rückgängig machen. |
| es | Tu Allong y tus registros se eliminarán definitivamente en 14 días (${d}). El Allong de este dispositivo se elimina al instante. No se puede deshacer. |
| fr | Votre Allong et vos données seront définitivement supprimés dans 14 jours (${d}). L’Allong de cet appareil est supprimé immédiatement. Cette action est irréversible. |
| id | Allong dan catatan Anda akan dihapus permanen dalam 14 hari (${d}). Allong di perangkat ini langsung dihapus. Tindakan ini tidak bisa dibatalkan. |
| it | Il tuo Allong e i tuoi dati verranno eliminati definitivamente tra 14 giorni (${d}). L’Allong su questo dispositivo viene eliminato subito. L’operazione non si può annullare. |
| ja | Allongと記録は14日後（${d}）に完全に削除されます。このデバイスのAllongはすぐに削除されます。元に戻せません。 |
| pt | Seu Allong e seus registros serão excluídos permanentemente em 14 dias (${d}). O Allong deste dispositivo é excluído na hora. Isso não pode ser desfeito. |
| ru | Ваш Allong и записи будут безвозвратно удалены через 14 дней (${d}). Allong на этом устройстве удаляется сразу. Это нельзя отменить. |
| tr | Allong’unuz ve kayıtlarınız 14 gün sonra (${d}) kalıcı olarak silinir. Bu cihazdaki Allong hemen silinir. Bu işlem geri alınamaz. |
| vi | Allong và ghi chép của bạn sẽ bị xóa vĩnh viễn sau 14 ngày (${d}). Allong trên thiết bị này bị xóa ngay. Không thể hoàn tác. |
| zhHans | 你的 Allong 和记录将在 14 天后（${d}）被永久删除。这台设备上的 Allong 会立即删除。此操作无法撤销。 |
| zhHant | 你的 Allong 與紀錄將在 14 天後（${d}）永久刪除。此裝置上的 Allong 會立即刪除。此操作無法還原。 |

#### delDoneTitle

| 언어 | 문구 |
|---|---|
| ko | 삭제를 요청했어요 |
| en | Deletion Requested |
| de | Löschung angefordert |
| es | Eliminación solicitada |
| fr | Suppression demandée |
| id | Penghapusan diminta |
| it | Eliminazione richiesta |
| ja | 削除をリクエストしました |
| pt | Exclusão solicitada |
| ru | Удаление запрошено |
| tr | Silme istendi |
| vi | Đã yêu cầu xóa |
| zhHans | 已申请删除 |
| zhHant | 已申請刪除 |

#### delDoneBody

| 언어 | 문구 |
|---|---|
| ko | ${d}에 완전히 지워져요. |
| en | Everything will be permanently deleted on ${d}. |
| de | Alles wird am ${d} endgültig gelöscht. |
| es | Todo se eliminará definitivamente el ${d}. |
| fr | Tout sera définitivement supprimé le ${d}. |
| id | Semuanya akan dihapus permanen pada ${d}. |
| it | Tutto verrà eliminato definitivamente il ${d}. |
| ja | ${d}にすべて完全に削除されます。 |
| pt | Tudo será excluído permanentemente em ${d}. |
| ru | Всё будет безвозвратно удалено ${d}. |
| tr | Her şey ${d} tarihinde kalıcı olarak silinecek. |
| vi | Mọi thứ sẽ bị xóa vĩnh viễn vào ${d}. |
| zhHans | 所有内容将于 ${d} 被永久删除。 |
| zhHant | 所有內容將於 ${d} 永久刪除。 |

#### failDel

| 언어 | 문구 |
|---|---|
| ko | 삭제하지 못했어요 |
| en | Couldn’t Delete Account |
| de | Konto konnte nicht gelöscht werden |
| es | No se pudo eliminar la cuenta |
| fr | Impossible de supprimer le compte |
| id | Tidak bisa menghapus akun |
| it | Impossibile eliminare l’account |
| ja | アカウントを削除できませんでした |
| pt | Não foi possível excluir a conta |
| ru | Не удалось удалить аккаунт |
| tr | Hesap silinemedi |
| vi | Không thể xóa tài khoản |
| zhHans | 无法删除账号 |
| zhHant | 無法刪除帳號 |

#### continueGoogle

Google 로그인 단추(11-21 종인님 — 알롱·한배·맵나이츠 공통, 원본 알롱 settings.ts). Apple 단추는 시스템 단추(Sign in with Apple)라 문구를 두지 않는다.

**단추 순서**(12-31 종인님 "안드 앱에서는 구글로 계속하기가 위에있어야지"·"이점은 다른앱도 참고하게해"): iPhone은 Apple이 위, Android는 Google이 위. 계정 연결 시트·첫 로그인·체험 뒤 로그인 창 모두 같고, 화면 낭독 순서도 보이는 순서와 같게(CSS order로 바꾸지 않음).

| 언어 | 문구 |
|---|---|
| ko | Google로 계속하기 |
| en | Continue with Google |
| de | Weiter mit Google |
| es | Continuar con Google |
| fr | Continuer avec Google |
| id | Lanjutkan dengan Google |
| it | Continua con Google |
| ja | Googleで続ける |
| pt | Continuar com o Google |
| ru | Продолжить с Google |
| tr | Google ile devam et |
| vi | Tiếp tục với Google |
| zhHans | 通过 Google 继续 |
| zhHant | 使用 Google 繼續 |

#### failLogout

로그아웃 실패 창 제목(11-21 종인님 — 공용 `serverFailed` '연결하지 못했어요'는 무엇이 실패했는지 안 보여서, 원본 알롱 1c2bd5db), 본문 `tryLater`.

| 언어 | 문구 |
|---|---|
| ko | 로그아웃하지 못했어요 |
| en | Couldn’t Sign Out |
| de | Abmelden nicht möglich |
| es | No se pudo cerrar sesión |
| fr | Déconnexion impossible |
| id | Tidak Dapat Keluar |
| it | Impossibile uscire |
| ja | ログアウトできませんでした |
| pt | Não foi possível sair |
| ru | Не удалось выйти |
| tr | Çıkış yapılamadı |
| vi | Không thể đăng xuất |
| zhHans | 无法退出登录 |
| zhHant | 無法登出 |

#### tryLater

| 언어 | 문구 |
|---|---|
| ko | 잠시 뒤 다시 해 주세요. |
| en | Please try again in a moment. |
| de | Bitte versuche es gleich noch einmal. |
| es | Inténtalo de nuevo en un momento. |
| fr | Veuillez réessayer dans un instant. |
| id | Coba lagi nanti. |
| it | Riprova tra un momento. |
| ja | しばらくしてからもう一度お試しください。 |
| pt | Tente novamente em instantes. |
| ru | Повторите попытку чуть позже. |
| tr | Lütfen biraz sonra tekrar deneyin. |
| vi | Vui lòng thử lại sau giây lát. |
| zhHans | 请稍后再试。 |
| zhHant | 請稍後再試。 |

#### restoreTitle

| 언어 | 문구 |
|---|---|
| ko | 삭제를 취소할까요? |
| en | Cancel Deletion? |
| de | Löschung abbrechen? |
| es | ¿Cancelar la eliminación? |
| fr | Annuler la suppression ? |
| id | Batalkan penghapusan? |
| it | Annullare l’eliminazione? |
| ja | 削除を取り消しますか？ |
| pt | Cancelar a exclusão? |
| ru | Отменить удаление? |
| tr | Silme iptal edilsin mi? |
| vi | Hủy việc xóa? |
| zhHans | 要取消删除吗？ |
| zhHant | 要取消刪除嗎？ |

#### restoreBody

| 언어 | 문구 |
|---|---|
| ko | ${d}에 지워질 예정이에요. |
| en | Scheduled to be deleted on ${d}. |
| de | Wird am ${d} gelöscht. |
| es | Se eliminará el ${d}. |
| fr | Suppression prévue le ${d}. |
| id | Dijadwalkan dihapus pada ${d}. |
| it | Eliminazione prevista il ${d}. |
| ja | ${d}に削除される予定です。 |
| pt | Exclusão prevista para ${d}. |
| ru | Удаление запланировано на ${d}. |
| tr | ${d} tarihinde silinecek. |
| vi | Dự kiến xóa vào ${d}. |
| zhHans | 预定于 ${d} 删除。 |
| zhHant | 預定於 ${d} 刪除。 |

#### restoreYes

| 언어 | 문구 |
|---|---|
| ko | 삭제 취소하고 불러오기 |
| en | Cancel Deletion and Load |
| de | Löschung abbrechen und laden |
| es | Cancelar eliminación y cargar |
| fr | Annuler la suppression et charger |
| id | Batalkan penghapusan dan muat |
| it | Annulla eliminazione e carica |
| ja | 削除を取り消して読み込む |
| pt | Cancelar exclusão e carregar |
| ru | Отменить удаление и загрузить |
| tr | Silmeyi iptal et ve yükle |
| vi | Hủy xóa và tải về |
| zhHans | 取消删除并载入 |
| zhHant | 取消刪除並載入 |

#### restoreNow

| 언어 | 문구 |
|---|---|
| ko | 지금 바로 삭제 |
| en | Delete Now |
| de | Jetzt löschen |
| es | Eliminar ahora |
| fr | Supprimer maintenant |
| id | Hapus sekarang |
| it | Elimina ora |
| ja | 今すぐ削除 |
| pt | Excluir agora |
| ru | Удалить сейчас |
| tr | Şimdi sil |
| vi | Xóa ngay |
| zhHans | 立即删除 |
| zhHant | 立即刪除 |

#### kickedTitle

| 언어 | 문구 |
|---|---|
| ko | 연결이 해제됐어요 |
| en | Disconnected |
| de | Getrennt |
| es | Desconectado |
| fr | Déconnecté |
| id | Terputus |
| it | Disconnesso |
| ja | 連携が解除されました |
| pt | Desconectado |
| ru | Отключено |
| tr | Bağlantı kesildi |
| vi | Đã ngắt kết nối |
| zhHans | 已解除连接 |
| zhHant | 已解除連接 |

#### kickedDeletedBody

| 언어 | 문구 |
|---|---|
| ko | 다른 기기에서 이 계정의 삭제를 요청해 이 기기의 기록은 지워져요. |
| en | Deletion of this account was requested on another device, so this device’s records will be erased. |
| de | Auf einem anderen Gerät wurde die Löschung dieses Kontos angefordert, daher werden die Einträge auf diesem Gerät gelöscht. |
| es | Se solicitó eliminar esta cuenta desde otro dispositivo, así que se borrarán los registros de este. |
| fr | La suppression de ce compte a été demandée sur un autre appareil ; les données de cet appareil vont être effacées. |
| id | Penghapusan akun ini diminta dari perangkat lain, jadi catatan di perangkat ini akan dihapus. |
| it | L’eliminazione di questo account è stata richiesta da un altro dispositivo, quindi i dati su questo dispositivo verranno cancellati. |
| ja | 別のデバイスでこのアカウントの削除がリクエストされたため、このデバイスの記録は消去されます。 |
| pt | A exclusão desta conta foi solicitada em outro dispositivo, então os registros deste dispositivo serão apagados. |
| ru | Удаление этого аккаунта запрошено на другом устройстве, поэтому записи на этом устройстве будут стёрты. |
| tr | Bu hesabın silinmesi başka bir cihazda istendi, bu yüzden bu cihazdaki kayıtlar silinecek. |
| vi | Việc xóa tài khoản này được yêu cầu trên thiết bị khác, nên ghi chép trên thiết bị này sẽ bị xóa. |
| zhHans | 已在另一台设备上申请删除此账号，因此这台设备上的记录将被清除。 |
| zhHant | 已在另一台裝置上申請刪除此帳號，因此此裝置上的紀錄將被清除。 |

#### acctDeleted

| 언어 | 문구 |
|---|---|
| ko | 계정이 삭제됐어요 |
| en | Your account was deleted |
| de | Dein Konto wurde gelöscht |
| es | Tu cuenta se eliminó |
| fr | Votre compte a été supprimé |
| id | Akun Anda telah dihapus |
| it | Il tuo account è stato eliminato |
| ja | アカウントが削除されました |
| pt | Sua conta foi excluída |
| ru | Ваш аккаунт удалён |
| tr | Hesabınız silindi |
| vi | Tài khoản của bạn đã bị xóa |
| zhHans | 你的账号已删除 |
| zhHant | 你的帳號已刪除 |

#### logoutRow

| 언어 | 문구 |
|---|---|
| ko | 로그아웃 |
| en | Sign Out |
| de | Abmelden |
| es | Cerrar sesión |
| fr | Se déconnecter |
| id | Keluar |
| it | Esci |
| ja | ログアウト |
| pt | Sair |
| ru | Выйти |
| tr | Çıkış yap |
| vi | Đăng xuất |
| zhHans | 退出登录 |
| zhHant | 登出 |

#### logoutTitle

| 언어 | 문구 |
|---|---|
| ko | 로그아웃할까요? |
| en | Sign Out? |
| de | Abmelden? |
| es | ¿Cerrar sesión? |
| fr | Se déconnecter ? |
| id | Keluar? |
| it | Uscire? |
| ja | ログアウトしますか？ |
| pt | Sair da conta? |
| ru | Выйти из аккаунта? |
| tr | Çıkış yapılsın mı? |
| vi | Đăng xuất? |
| zhHans | 要退出登录吗？ |
| zhHant | 要登出嗎？ |

#### logoutBody

| 언어 | 문구 |
|---|---|
| ko | 다시 로그인하면 이 알롱을 불러와요. |
| en | Sign in again to bring this Allong back. |
| de | Melde dich wieder an, um diesen Allong zurückzuholen. |
| es | Inicia sesión de nuevo para recuperar este Allong. |
| fr | Reconnectez-vous pour retrouver cet Allong. |
| id | Masuk lagi untuk memulihkan Allong ini. |
| it | Accedi di nuovo per recuperare questo Allong. |
| ja | もう一度サインインすると、このAllongを呼び戻せます。 |
| pt | Entre de novo para recuperar este Allong. |
| ru | Войдите снова, чтобы вернуть этого Allong. |
| tr | Bu Allong’u geri getirmek için yeniden giriş yapın. |
| vi | Đăng nhập lại để lấy lại Allong này. |
| zhHans | 重新登录即可找回这个 Allong。 |
| zhHant | 重新登入即可找回這個 Allong。 |

### ② 한배 몫 — 앱마다 다른 두 문구

원본은 한배 저장소 `prd/me/strings-account.md`(24f56d9). 나머지 ② 문구는 위 표를 글자 그대로. 서버에서 지우는 것 = 닉네임·프로필(가진 아이템)·포인트, 이 기기에서 바로 지우는 것 = 지난 판·내 최고 기록·가린 사람 목록.

#### 한배 delBodyLinked

| 언어 | 문구 |
|---|---|
| ko | 닉네임·프로필·포인트가 14일 뒤(${d}) 완전히 지워져요. 그 전에 같은 ${p} 계정으로 로그인하면 되돌릴 수 있어요. 이 기기의 기록은 바로 지워져요. |
| en | Your nickname, profile, and points will be permanently deleted in 14 days (${d}). Sign in with the same ${p} account before then to undo this. Records on this device are erased right away. |
| de | Dein Spitzname, dein Profil und deine Punkte werden in 14 Tagen (${d}) endgültig gelöscht. Melde dich vorher mit demselben ${p}-Konto an, um das rückgängig zu machen. Die Einträge auf diesem Gerät werden sofort gelöscht. |
| es | Tu apodo, tu perfil y tus puntos se eliminarán definitivamente en 14 días (${d}). Antes de eso, inicia sesión con la misma cuenta de ${p} para deshacerlo. Los registros de este dispositivo se eliminan al instante. |
| fr | Votre pseudo, votre profil et vos points seront définitivement supprimés dans 14 jours (${d}). Connectez-vous avant avec le même compte ${p} pour annuler. Les données de cet appareil sont supprimées immédiatement. |
| id | Nama panggilan, profil, dan poin Anda akan dihapus permanen dalam 14 hari (${d}). Masuk dengan akun ${p} yang sama sebelum itu untuk membatalkan. Catatan di perangkat ini langsung dihapus. |
| it | Il tuo nickname, il profilo e i punti verranno eliminati definitivamente tra 14 giorni (${d}). Prima di allora, accedi con lo stesso account ${p} per annullare. I dati su questo dispositivo vengono eliminati subito. |
| ja | ニックネーム・プロフィール・ポイントは14日後（${d}）に完全に削除されます。それまでに同じ${p}アカウントでサインインすると取り消せます。このデバイスの記録はすぐに削除されます。 |
| pt | Seu apelido, perfil e pontos serão excluídos permanentemente em 14 dias (${d}). Antes disso, entre com a mesma conta ${p} para desfazer. Os registros deste dispositivo são excluídos na hora. |
| ru | Ваш ник, профиль и баллы будут безвозвратно удалены через 14 дней (${d}). Чтобы отменить, войдите до этого в тот же аккаунт ${p}. Записи на этом устройстве удаляются сразу. |
| tr | Takma adınız, profiliniz ve puanlarınız 14 gün sonra (${d}) kalıcı olarak silinir. Geri almak için o zamana kadar aynı ${p} hesabıyla giriş yapın. Bu cihazdaki kayıtlar hemen silinir. |
| vi | Biệt danh, hồ sơ và điểm của bạn sẽ bị xóa vĩnh viễn sau 14 ngày (${d}). Hãy đăng nhập lại bằng cùng tài khoản ${p} trước đó để hoàn tác. Ghi chép trên thiết bị này bị xóa ngay. |
| zhHans | 你的昵称、头像和积分将在 14 天后（${d}）被永久删除。在此之前用同一个 ${p} 账号登录即可撤销。这台设备上的记录会立即删除。 |
| zhHant | 你的暱稱、頭像與點數將在 14 天後（${d}）永久刪除。在此之前用同一個 ${p} 帳號登入即可復原。此裝置上的紀錄會立即刪除。 |

#### 한배 logoutBody

| 언어 | 문구 |
|---|---|
| ko | 다시 로그인하면 닉네임·프로필·포인트를 불러와요. |
| en | Sign in again to bring back your nickname, profile, and points. |
| de | Melde dich wieder an, um Spitzname, Profil und Punkte zurückzuholen. |
| es | Inicia sesión de nuevo para recuperar tu apodo, tu perfil y tus puntos. |
| fr | Reconnectez-vous pour retrouver votre pseudo, votre profil et vos points. |
| id | Masuk lagi untuk memulihkan nama panggilan, profil, dan poin Anda. |
| it | Accedi di nuovo per recuperare nickname, profilo e punti. |
| ja | もう一度サインインすると、ニックネーム・プロフィール・ポイントを呼び戻せます。 |
| pt | Entre de novo para recuperar seu apelido, perfil e pontos. |
| ru | Войдите снова, чтобы вернуть ник, профиль и баллы. |
| tr | Takma adınızı, profilinizi ve puanlarınızı geri getirmek için yeniden giriş yapın. |
| vi | Đăng nhập lại để lấy lại biệt danh, hồ sơ và điểm. |
| zhHans | 重新登录即可找回昵称、头像和积分。 |
| zhHant | 重新登入即可找回暱稱、頭像與點數。 |

### ② 맵나이츠 몫 — 앱마다 다른 두 문구

원본은 맵나이츠 저장소 `prd/settings/spec.md`(e859929). 게스트 있음(11-22 종인님 — 채팅 쓰기·거래소는 계정 연결 뒤, 기획 맵나이츠 guest1122), Apple·Google 연결은 설정 '계정 연결'(11-22 종인님 "로그인은 구글 애플 두개 제공해"), 나머지 ② 문구는 위 표를 글자 그대로. 서버에서 지우는 것 = 캐릭터(기사단)·가방, 이 기기에서 바로 지우는 것 = 기기 안 기록. `${p}`는 로그인한 계정 종류(Apple·Google, 둘 다 1.0.0). 다국어 판을 만들 때 '가방'은 앱 안 가방 탭 이름과 같은 낱말로 맞춘다(11-11 코어 초안).

#### 맵나이츠 delBodyLinked

| 언어 | 문구 |
|---|---|
| ko | 캐릭터와 가방이 14일 뒤(${d}) 완전히 지워져요. 그 전에 같은 ${p} 계정으로 로그인하면 되돌릴 수 있어요. 이 기기의 기록은 바로 지워져요. |
| en | Your characters and bag will be permanently deleted in 14 days (${d}). Sign in with the same ${p} account before then to undo this. Records on this device are erased right away. |
| de | Deine Charaktere und deine Tasche werden in 14 Tagen (${d}) endgültig gelöscht. Melde dich vorher mit demselben ${p}-Konto an, um das rückgängig zu machen. Die Einträge auf diesem Gerät werden sofort gelöscht. |
| es | Tus personajes y tu bolsa se eliminarán definitivamente en 14 días (${d}). Antes de eso, inicia sesión con la misma cuenta de ${p} para deshacerlo. Los registros de este dispositivo se eliminan al instante. |
| fr | Vos personnages et votre sac seront définitivement supprimés dans 14 jours (${d}). Connectez-vous avant avec le même compte ${p} pour annuler. Les données de cet appareil sont supprimées immédiatement. |
| id | Karakter dan tas Anda akan dihapus permanen dalam 14 hari (${d}). Masuk dengan akun ${p} yang sama sebelum itu untuk membatalkan. Catatan di perangkat ini langsung dihapus. |
| it | I tuoi personaggi e la borsa verranno eliminati definitivamente tra 14 giorni (${d}). Prima di allora, accedi con lo stesso account ${p} per annullare. I dati su questo dispositivo vengono eliminati subito. |
| ja | キャラクターとバッグは14日後（${d}）に完全に削除されます。それまでに同じ${p}アカウントでサインインすると取り消せます。このデバイスの記録はすぐに削除されます。 |
| pt | Seus personagens e sua bolsa serão excluídos permanentemente em 14 dias (${d}). Antes disso, entre com a mesma conta ${p} para desfazer. Os registros deste dispositivo são excluídos na hora. |
| ru | Ваши персонажи и сумка будут безвозвратно удалены через 14 дней (${d}). Чтобы отменить, войдите до этого в тот же аккаунт ${p}. Записи на этом устройстве удаляются сразу. |
| tr | Karakterleriniz ve çantanız 14 gün sonra (${d}) kalıcı olarak silinir. Geri almak için o zamana kadar aynı ${p} hesabıyla giriş yapın. Bu cihazdaki kayıtlar hemen silinir. |
| vi | Nhân vật và túi đồ của bạn sẽ bị xóa vĩnh viễn sau 14 ngày (${d}). Hãy đăng nhập lại bằng cùng tài khoản ${p} trước đó để hoàn tác. Ghi chép trên thiết bị này bị xóa ngay. |
| zhHans | 你的角色和背包将在 14 天后（${d}）被永久删除。在此之前用同一个 ${p} 账号登录即可撤销。这台设备上的记录会立即删除。 |
| zhHant | 你的角色與背包將在 14 天後（${d}）永久刪除。在此之前用同一個 ${p} 帳號登入即可復原。此裝置上的紀錄會立即刪除。 |

#### 맵나이츠 delBodyGuest

게스트 계정 삭제 확인 창 본문(11-22) — 맵나이츠 delBodyLinked 첫째·셋째 문장 + 위 delBodyGuest 마지막 문장.

| 언어 | 문구 |
|---|---|
| ko | 캐릭터와 가방이 14일 뒤(${d}) 완전히 지워져요. 이 기기의 기록은 바로 지워져요. 되돌릴 수 없어요. |
| en | Your characters and bag will be permanently deleted in 14 days (${d}). Records on this device are erased right away. This can’t be undone. |
| de | Deine Charaktere und deine Tasche werden in 14 Tagen (${d}) endgültig gelöscht. Die Einträge auf diesem Gerät werden sofort gelöscht. Das lässt sich nicht rückgängig machen. |
| es | Tus personajes y tu bolsa se eliminarán definitivamente en 14 días (${d}). Los registros de este dispositivo se eliminan al instante. No se puede deshacer. |
| fr | Vos personnages et votre sac seront définitivement supprimés dans 14 jours (${d}). Les données de cet appareil sont supprimées immédiatement. Cette action est irréversible. |
| id | Karakter dan tas Anda akan dihapus permanen dalam 14 hari (${d}). Catatan di perangkat ini langsung dihapus. Tindakan ini tidak bisa dibatalkan. |
| it | I tuoi personaggi e la borsa verranno eliminati definitivamente tra 14 giorni (${d}). I dati su questo dispositivo vengono eliminati subito. L’operazione non si può annullare. |
| ja | キャラクターとバッグは14日後（${d}）に完全に削除されます。このデバイスの記録はすぐに削除されます。元に戻せません。 |
| pt | Seus personagens e sua bolsa serão excluídos permanentemente em 14 dias (${d}). Os registros deste dispositivo são excluídos na hora. Isso não pode ser desfeito. |
| ru | Ваши персонажи и сумка будут безвозвратно удалены через 14 дней (${d}). Записи на этом устройстве удаляются сразу. Это нельзя отменить. |
| tr | Karakterleriniz ve çantanız 14 gün sonra (${d}) kalıcı olarak silinir. Bu cihazdaki kayıtlar hemen silinir. Bu işlem geri alınamaz. |
| vi | Nhân vật và túi đồ của bạn sẽ bị xóa vĩnh viễn sau 14 ngày (${d}). Ghi chép trên thiết bị này bị xóa ngay. Không thể hoàn tác. |
| zhHans | 你的角色和背包将在 14 天后（${d}）被永久删除。这台设备上的记录会立即删除。此操作无法撤销。 |
| zhHant | 你的角色與背包將在 14 天後（${d}）永久刪除。此裝置上的紀錄會立即刪除。此操作無法還原。 |

#### 맵나이츠 logoutBody

| 언어 | 문구 |
|---|---|
| ko | 다시 로그인하면 캐릭터와 가방을 불러와요. |
| en | Sign in again to bring back your characters and bag. |
| de | Melde dich wieder an, um deine Charaktere und deine Tasche zurückzuholen. |
| es | Inicia sesión de nuevo para recuperar tus personajes y tu bolsa. |
| fr | Reconnectez-vous pour retrouver vos personnages et votre sac. |
| id | Masuk lagi untuk memulihkan karakter dan tas Anda. |
| it | Accedi di nuovo per recuperare i tuoi personaggi e la borsa. |
| ja | もう一度サインインすると、キャラクターとバッグを呼び戻せます。 |
| pt | Entre de novo para recuperar seus personagens e sua bolsa. |
| ru | Войдите снова, чтобы вернуть персонажей и сумку. |
| tr | Karakterlerinizi ve çantanızı geri getirmek için yeniden giriş yapın. |
| vi | Đăng nhập lại để lấy lại nhân vật và túi đồ. |
| zhHans | 重新登录即可找回角色和背包。 |
| zhHant | 重新登入即可找回角色與背包。 |
