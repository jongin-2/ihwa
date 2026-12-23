#!/usr/bin/env python3
"""심사 제출 전 '종인님 말씀 대조' 확인 — 여러 앱 공용(ihwa-site/app-kit/scripts/). 앱에 복사하지 않고 여기 것을 바로 부른다.
계기: 12-24 종인님 "왜 이런 일이 발생했는지 체크하고 다시는 발행하지 않게해" — 한배 1.2.5가 '비로그인만 체험'을 로그인한 사람까지 넓혀 나갔는데, QA가 기획서만 기준으로 봐서 통과했다.

QA_RESULT(iCloud ihwa/<앱>/work)에 아래 절이 있어야 통과:
  ## <버전> 종인님 말씀 대조
  | 종인님 말씀(원문) | 앱에서 본 것(화면·상태·증거) | 결과 |
  |---|---|---|
  | 비로그인만 체험식으로 가능하게 하라고 했잖아 | 비로그인: [체험하기] 뜸 / 로그인·탑승 전: 안 뜸 — a.png, b.png | 같음 |
  ### 세션이 정한 것
  - 단추 글 '체험하기'(또는 '- 없음')

막는 것: 절·표·'세션이 정한 것'이 없음, 칸이 빔, 결과가 '같음'이 아님, 원문이 FEEDBACK.md에 글자 그대로 없음(바꿔 쓴 말 막기).
못 보는 것: 빠뜨린 말씀 — 표에 안 적은 말씀이 있는지는 FEEDBACK을 읽고 사람이 확인한다.
쓰기: python3 ~/Projects/ihwa-site/app-kit/scripts/check-user-words.py <앱> <버전>   (종료 코드 0 통과, 1 막음)
"""
import os
import re
import subprocess
import sys

WORK = os.environ.get('IHWA_WORK_ROOT', os.path.expanduser('~/Library/Mobile Documents/com~apple~CloudDocs/ihwa'))


def squash(s):
    """줄바꿈·겹친 공백·따옴표·표 이스케이프 차이는 무시."""
    return re.sub(r'\s+', ' ', re.sub(r'["“”*`]|\\(?=\|)', '', s)).strip()


def cells(line):
    return [c.strip() for c in re.split(r'(?<!\\)\|', line.strip().strip('|'))]


def check(qa, feedback, ver):
    """→ 문제 목록(비면 통과)."""
    found = re.findall(rf'^## {re.escape(ver)} 종인님 말씀 대조[^\n]*\n(.*?)(?=^## |\Z)', qa, re.M | re.S)
    if not found:
        return [f'QA_RESULT에 "## {ver} 종인님 말씀 대조" 절이 없음']
    body = found[-1]  # 다시 만든 판은 맨 아래 절만 본다
    table, _, decided = body.partition('### 세션이 정한 것')
    rows = [cells(l) for l in table.splitlines() if l.strip().startswith('|') and not set(l.strip()) <= set('|-: ')]
    rows = [r for r in rows if not r[0].startswith('종인님 말씀')]
    bad = []
    if not rows:
        bad.append('대조 표에 말씀이 한 줄도 없음')
    fb = squash(feedback)
    for r in rows:
        name = r[0][:40] or '(빈 칸)'
        if len(r) != 3 or not all(r):
            bad.append(f'{name} — 세 칸(원문·앱에서 본 것·결과)을 다 채워야 함')
            continue
        if r[2] != '같음':
            bad.append(f'{name} — 결과가 "{r[2]}"(같음이어야 함)')
        if squash(r[0]) not in fb:
            bad.append(f'{name} — FEEDBACK에 이 글자 그대로의 말씀이 없음(바꿔 쓰지 말고 원문으로)')
    if not re.search(r'^\s*- \S', decided, re.M):
        bad.append('"### 세션이 정한 것" 목록이 없음(없으면 "- 없음")')
    return bad


def main(argv):
    if len(argv) != 2 or not re.fullmatch(r'\d+\.\d+\.\d+', argv[1]):
        print(__doc__)
        return 1
    app, ver = argv
    texts = []
    for name in ('QA_RESULT.md', 'FEEDBACK.md'):
        p = os.path.join(WORK, app, 'work', name)
        subprocess.run(['brctl', 'download', p], capture_output=True)
        try:
            with open(p, encoding='utf-8') as f:
                texts.append(f.read())
        except OSError:
            print(f'✋ 못 읽음 — {p}. 제출 막음')
            return 1
    bad = check(*texts, ver)
    if bad:
        print(f'✋ {app} {ver} 종인님 말씀 대조가 끝나지 않음 — 제출 막음:\n- ' + '\n- '.join(bad))
        return 1
    print(f'통과: {app} {ver} 종인님 말씀 대조')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
