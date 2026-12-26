#!/usr/bin/env python3
"""심사 제출 전 법률·라이선스 확인 — 여러 앱 공용(ihwa-site/app-kit/scripts/). 앱에 복사하지 않고 여기 것을 바로 부른다.
계기: 12-26 종인님 "현재 모든 앱 코드 법률 이슈없나랑 라이선스 정보 표시 부분 점검하고 버전 출시마다 체크해"

① 자동: 앱에 들어가는 패키지(전이 의존성)·외부 Pod가 고지 파일(src/lib/licenses.json)에 다 있는지, 본문이 전문인지, 허용 밖 라이선스가 없는지, 글꼴 고지가 있는지.
② 사람: QA_RESULT(iCloud ihwa/<앱>/work)에 아래 절이 있어야 통과. 결과는 '맞음' 또는 '해당 없음(이유)'만.
  ## <버전> 법률 점검
  | 항목 | 확인한 것(화면·파일·증거) | 결과 |
  |---|---|---|
  | 수집·외부 요청 | … | 맞음 |
항목(이름 그대로): ITEMS 참고.
경고만: 개인정보 매니페스트 수집 항목이 빈 값, 결제·광고·추적 SDK가 있음(사람 표에서 확인).
못 보는 것: Android gradle 라이브러리 고지, 라이선스 해석(변호사 검토가 아님).
쓰기: python3 ~/Projects/ihwa-site/app-kit/scripts/check-legal.py <앱> <버전>   (종료 코드 0 통과, 1 막음)
앱 폴더는 ~/Projects/<앱>* 가운데 app.json 버전이 같고 패키지가 설치된 곳(여럿이면 iOS를 빌드한 곳). 못 찾으면 IHWA_APP_DIR로 준다.
"""
import glob
import json
import os
import re
import subprocess
import sys

WORK = os.environ.get('IHWA_WORK_ROOT', os.path.expanduser('~/Library/Mobile Documents/com~apple~CloudDocs/ihwa'))
PROJECTS = os.environ.get('IHWA_PROJECTS', os.path.expanduser('~/Projects'))
ITEMS = {
    '수집·외부 요청': '서버로 보내는 값·외부 요청 = 방침 = 스토어 개인정보 표시',
    '계정 삭제': '앱 안에서 삭제됨, Android는 웹 삭제 주소도',
    '권한·위치': '권한 문구가 실제 쓰임과 같음, 위치 약관 대상인지',
    '자료 출처': '공개 데이터·API 이용 조건대로 출처 표시',
    '고지 화면': '실제 앱에서 라이선스 화면과 본문이 열림',
    '새 자산·상표': '새 그림·소리·글꼴·이름의 출처와 상표',
    '결제·확률·광고': '결제·확률 표시·광고성 알림 동의',
    'AI 생성 표시': 'AI로 만든 것의 표시 의무 해당 여부',
}
BAD = re.compile(r'GPL|SSPL|BUSL|-NC\b|UNLICENSED|Commercial|SEE LICENSE|^None$|^\?*$', re.I)
STUB = re.compile(r'전문은|full (license )?text (is )?(available|at)|see (the )?repository', re.I)
SDK = re.compile(r'purchases|in-app-purchases|react-native-iap|expo-iap|google-mobile-ads|admob|applovin|tracking-transparency|appsflyer|adjust|fbsdk', re.I)


def allowed(lic):
    """'A OR B'는 하나만 허용이면 됨, 'A AND B'는 모두."""
    parts = re.split(r'\s+OR\s+|/', re.sub(r'[()]', '', str(lic or '')), flags=re.I)
    return any(not any(BAD.search(x.strip()) for x in re.split(r'\s+AND\s+', p, flags=re.I)) for p in parts)


def installed(base):
    """앱에 들어가는 패키지(전이 포함) → [(이름, 판, 라이선스)], 설치 안 된 직접 의존성."""
    def load(p):
        with open(os.path.join(p, 'package.json'), encoding='utf-8') as f:
            return json.load(f)

    def find(name, frm):
        p = frm
        while True:
            c = os.path.join(p, 'node_modules', name)
            if os.path.exists(os.path.join(c, 'package.json')):
                return os.path.realpath(c)
            up = os.path.dirname(p)
            if up == p:
                break
            p = up
        c = os.path.join(base, 'node_modules', name)
        return os.path.realpath(c) if os.path.exists(os.path.join(c, 'package.json')) else None

    seen, missing = {}, []
    todo = [(n, base, True) for n in load(base).get('dependencies', {})]
    while todo:
        name, frm, direct = todo.pop()
        p = find(name, frm)
        if not p:
            if direct:
                missing.append(name)
            continue
        if p in seen:
            continue
        j = load(p)
        lic = j.get('license') or j.get('licenses')
        if isinstance(lic, dict):
            lic = lic.get('type')
        if isinstance(lic, list):
            lic = ' OR '.join(str(x.get('type')) if isinstance(x, dict) else str(x) for x in lic)
        own = '/node_modules/' not in p  # 저장소 안 자체 모듈(modules/)은 고지 대상이 아님
        seen[p] = None if own else (name, str(j.get('version')), str(lic))
        todo += [(k, p, False) for k in j.get('dependencies', {})]
    return [v for v in seen.values() if v], missing


def notices(base):
    with open(os.path.join(base, 'src/lib/licenses.json'), encoding='utf-8') as f:
        d = json.load(f)
    items, paras = (d, []) if isinstance(d, list) else (d['items'], d.get('paras', []))
    return [(str(i['name']), str(i.get('license')), i.get('text') or '\n'.join(paras[k] for k in i.get('t', []))) for i in items]


def outside_pods(base):
    try:
        with open(os.path.join(base, 'ios/Podfile.lock'), encoding='utf-8') as f:
            s = f.read()
    except OSError:
        return None
    pods = {x.split('/')[0] for x in re.findall(r'^  - "?([\w\-/+.]+)', s.split('DEPENDENCIES:')[0], re.M)}
    ext = s.split('EXTERNAL SOURCES:')[1].split('CHECKOUT OPTIONS:')[0].split('SPEC CHECKSUMS:')[0] if 'EXTERNAL SOURCES:' in s else ''
    return pods - {x.split('/')[0] for x in re.findall(r'^  "?([\w\-+./]+)"?:\n    :', ext, re.M)}


def check_code(base):
    """→ (막을 것, 경고)."""
    try:
        have = notices(base)
    except (OSError, ValueError, KeyError, IndexError) as e:
        return [f'고지 파일을 못 읽음 — {base}/src/lib/licenses.json ({type(e).__name__})'], []
    pkgs, missing = installed(base)
    names = {n.lower() for n, _, _ in have}
    bad, warn = [], []
    if missing:
        bad.append('설치되지 않아 못 본 패키지(npm install 뒤 다시): ' + ', '.join(sorted(missing)[:10]))
    gone = sorted({n for n, _, _ in pkgs if n.lower() not in names})
    if gone:
        bad.append(f'고지에 없는 패키지 {len(gone)}개: ' + ', '.join(gone[:15]))
    pods = outside_pods(base)
    if pods is None:
        warn.append('ios/Podfile.lock이 없어 Pod 고지는 못 봄')
    else:
        gone = sorted(p for p in pods if p.lower() not in names)
        if gone:
            bad.append(f'고지에 없는 Pod {len(gone)}개: ' + ', '.join(gone[:15]))
    no = sorted({f'{n}({l})' for n, _, l in pkgs if not allowed(l)} | {f'{n}({l})' for n, l, _ in have if not allowed(l)})
    if no:
        bad.append('허용 밖이거나 라이선스를 알 수 없음: ' + ', '.join(no[:15]))
    # 자료 출처 표시·구글 SDK 약관 링크는 코드 라이선스가 아니라서 본문 길이를 보지 않는다
    code = {n.lower() for n, _, _ in pkgs} | {p.lower() for p in pods or ()}
    short = sorted({n for n, _, t in have if n.lower() in code and (len(t) < 150 or (len(t) < 600 and STUB.search(t)))})
    if short:
        bad.append('라이선스 본문이 전문이 아님: ' + ', '.join(short[:15]))
    files = subprocess.run(['git', '-C', base, 'ls-files', '.'], capture_output=True, text=True).stdout.splitlines()
    fonts = [os.path.basename(x) for x in files if re.search(r'\.(ttf|otf|ttc|woff2?)$', x, re.I)]
    if fonts and not any(re.search(r'OFL|Open Font', l + t[:400], re.I) for _, l, t in have):
        bad.append('글꼴 고지가 없음: ' + ', '.join(fonts[:8]))
    sdk = sorted({n for n, _, _ in pkgs if SDK.search(n)})
    if sdk:
        warn.append('결제·광고·추적 SDK: ' + ', '.join(sdk))
    for p in glob.glob(os.path.join(base, 'ios/*/PrivacyInfo.xcprivacy')):
        with open(p, encoding='utf-8') as f:
            if re.search(r'NSPrivacyCollectedDataTypes</key>\s*<array\s*/>|NSPrivacyCollectedDataTypes</key>\s*<array>\s*</array>', f.read()):
                warn.append('개인정보 매니페스트 수집 항목이 빈 값 — ' + os.path.relpath(p, base))
    return bad, warn


def check_table(qa, ver):
    found = re.findall(rf'^## {re.escape(ver)} 법률 점검[^\n]*\n(.*?)(?=^## |\Z)', qa, re.M | re.S)
    if not found:
        return [f'QA_RESULT에 "## {ver} 법률 점검" 절이 없음(항목: {", ".join(ITEMS)})']
    rows = {}
    for l in found[-1].splitlines():  # 다시 만든 판은 맨 아래 절만 본다
        if l.strip().startswith('|') and not set(l.strip()) <= set('|-: '):
            c = [x.strip() for x in re.split(r'(?<!\\)\|', l.strip().strip('|'))]
            rows[c[0]] = c
    bad = []
    for name, what in ITEMS.items():
        r = rows.get(name)
        if not r:
            bad.append(f'{name} — 줄이 없음({what})')
        elif len(r) != 3 or not all(r):
            bad.append(f'{name} — 세 칸(항목·확인한 것·결과)을 다 채워야 함')
        elif r[2] != '맞음' and not re.fullmatch(r'해당 없음\(.+\)', r[2]):
            bad.append(f"{name} — 결과가 \"{r[2]}\"('맞음' 또는 '해당 없음(이유)'만)")
    return bad


def app_dirs(app, ver):
    if os.environ.get('IHWA_APP_DIR'):
        return [os.environ['IHWA_APP_DIR']]
    out = []
    for p in sorted(glob.glob(os.path.join(PROJECTS, app + '*', 'impl', '*', 'app.json'))):
        try:
            with open(p, encoding='utf-8') as f:
                if json.load(f).get('expo', {}).get('version') == ver and os.path.isdir(os.path.join(os.path.dirname(p), 'node_modules')):
                    out.append(os.path.dirname(p))
        except (OSError, ValueError):
            pass
    # 작업 가지 폴더가 여럿이면 iOS를 실제로 빌드한 곳(Podfile.lock 있음)만 본다
    return [d for d in out if os.path.exists(os.path.join(d, 'ios/Podfile.lock'))] or out


def main(argv):
    if len(argv) != 2 or not re.fullmatch(r'\d+\.\d+\.\d+', argv[1]):
        print(__doc__)
        return 1
    app, ver = argv
    bad, warn = [], []
    dirs = app_dirs(app, ver)
    if not dirs:
        bad.append(f'app.json 버전이 {ver}인, 패키지가 설치된 앱 폴더를 못 찾음(IHWA_APP_DIR로 지정)')
    for d in dirs:
        b, w = check_code(d)
        tag = os.path.relpath(d, PROJECTS) + ': '
        bad += [tag + x for x in b]
        warn += [tag + x for x in w]
    p = os.path.join(WORK, app, 'work', 'QA_RESULT.md')
    subprocess.run(['brctl', 'download', p], capture_output=True)
    try:
        with open(p, encoding='utf-8') as f:
            bad += check_table(f.read(), ver)
    except OSError:
        bad.append(f'못 읽음 — {p}')
    if warn:
        print('경고(막지 않음):\n- ' + '\n- '.join(warn))
    if bad:
        print(f'✋ {app} {ver} 법률 점검이 끝나지 않음 — 제출 막음:\n- ' + '\n- '.join(bad))
        return 1
    print(f'통과: {app} {ver} 법률 점검')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
