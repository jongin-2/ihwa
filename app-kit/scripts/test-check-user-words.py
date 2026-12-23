#!/usr/bin/env python3
"""check-user-words.py 시험 — python3 app-kit/scripts/test-check-user-words.py (종료 코드 0 통과)"""
import importlib.util
import os

spec = importlib.util.spec_from_file_location('w', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'check-user-words.py'))
w = importlib.util.module_from_spec(spec)
spec.loader.exec_module(w)

FB = '- 07:16 종인님 "비로그인만 체험식으로\n가능하게 하라고 했잖아"\n'
HEAD = '## 1.2.6 종인님 말씀 대조\n| 종인님 말씀(원문) | 앱에서 본 것 | 결과 |\n|---|---|---|\n'
ROW = '| "비로그인만 체험식으로 가능하게 하라고 했잖아" | 비로그인만 뜸 — a.png | 같음 |\n'
END = '### 세션이 정한 것\n- 없음\n'
CASES = [
    ('다 맞음', HEAD + ROW + END, 0),
    ('뒤에 다른 절', HEAD + ROW + END + '## 1.2.6 다른 절\n| a | | 다름 |\n', 0),
    ('절 없음', '## 1.2.5 종인님 말씀 대조\n' + ROW + END, 1),
    ('표가 빔', HEAD + END, 1),
    ('결과 다름', HEAD + ROW.replace('같음', '다름') + END, 1),
    ('본 것이 빔', HEAD + ROW.replace('비로그인만 뜸 — a.png', '') + END, 1),
    ('바꿔 쓴 말씀', HEAD + ROW.replace('비로그인만 체험식으로', '탑승 전에도 체험을') + END, 1),
    ('정한 것 없음', HEAD + ROW, 1),
    ('마지막 절이 다름', HEAD + ROW + END + HEAD + ROW.replace('같음', '다름') + END, 1),
]
for name, qa, want in CASES:
    got = w.check(qa, FB, '1.2.6')
    assert len(got) == want, (name, got)
print(f'통과 {len(CASES)}건')
