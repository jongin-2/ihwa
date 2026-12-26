#!/usr/bin/env python3
"""check-legal.py 시험 — python3 app-kit/scripts/test-check-legal.py (종료 코드 0 통과)"""
import importlib.util
import json
import os
import tempfile

spec = importlib.util.spec_from_file_location('c', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'check-legal.py'))
c = importlib.util.module_from_spec(spec)
spec.loader.exec_module(c)

for lic, want in [('MIT', 1), ('(BSD-3-Clause OR GPL-2.0)', 1), ('MIT/GPL-3.0', 1), ('GPL-3.0', 0), ('LGPL-2.1', 0), ('MIT AND GPL-2.0', 0), ('CC-BY-NC-4.0', 0), ('None', 0), ('', 0), ('OFL-1.1', 1)]:
    assert c.allowed(lic) == bool(want), lic

HEAD = '## 1.2.6 법률 점검\n| 항목 | 확인한 것 | 결과 |\n|---|---|---|\n'
ROWS = ''.join(f'| {n} | a.png | 맞음 |\n' for n in c.ITEMS)
FIRST = next(iter(c.ITEMS))
TABLE = [
    ('다 맞음', HEAD + ROWS, 0),
    ('해당 없음에 이유', HEAD + ROWS.replace('| a.png | 맞음 |', '| 코드에 없음 | 해당 없음(결제 없음) |'), 0),
    ('이유 없는 해당 없음', HEAD + ROWS.replace('맞음', '해당 없음', 1), 1),
    ('확인 필요', HEAD + ROWS.replace('맞음', '확인 필요', 1), 1),
    ('본 것이 빔', HEAD + ROWS.replace('a.png', '', 1), 1),
    ('줄 빠짐', HEAD + ROWS.replace(f'| {FIRST} | a.png | 맞음 |\n', ''), 1),
    ('절 없음', '## 1.2.5 법률 점검\n' + ROWS, 1),
    ('마지막 절이 다름', HEAD + ROWS + HEAD + ROWS.replace('맞음', '틀림', 1), 1),
]
for name, qa, want in TABLE:
    got = c.check_table(qa, '1.2.6')
    assert len(got) == want, (name, got)

FULL = 'MIT License ' + 'x' * 700


def app(root, notice, pkgs):
    """pkgs: {이름: (라이선스, [의존성])} — 직접 의존성은 a 하나."""
    def put(p, o):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(o if isinstance(o, str) else json.dumps(o))
    put(f'{root}/package.json', {'dependencies': {'a': '1'}})
    for n, (lic, deps) in pkgs.items():
        put(f'{root}/node_modules/{n}/package.json', {'name': n, 'version': '1.0.0', 'license': lic, 'dependencies': {d: '1' for d in deps}})
    put(f'{root}/src/lib/licenses.json', notice)
    put(f'{root}/ios/Podfile.lock', 'PODS:\n  - Out (1.0)\n  - Own (1.0)\n\nDEPENDENCIES:\n  - Own\n\nEXTERNAL SOURCES:\n  Own:\n    :path: "../x"\n\nSPEC CHECKSUMS:\n')


def item(n, lic='MIT', text=FULL):
    return {'name': n, 'license': lic, 'text': text}


OK = {'a': ('MIT', ['b']), 'b': ('MIT', [])}
CODE = [
    ('다 있음', [item('a'), item('b'), item('Out')], OK, None),
    ('본문 색인 꼴', {'items': [{'name': n, 'license': 'MIT', 't': [0]} for n in ('a', 'b', 'Out')], 'paras': [FULL]}, OK, None),
    ('자료 출처는 짧아도 됨', [item('a'), item('b'), item('Out'), item('공공데이터', '공공누리', '출처: 서울시')], OK, None),
    ('건너 의존성 빠짐', [item('a'), item('Out')], OK, '패키지 1개: b'),
    ('Pod 빠짐', [item('a'), item('b')], OK, 'Pod 1개: Out'),
    ('전문 아님', [item('a'), item('b', text='MIT. ' + '-' * 200 + ' 전문은 저장소에서 확인'), item('Out')], OK, '전문이 아님: b'),
    ('허용 밖', [item('a'), item('b'), item('Out')], {**OK, 'b': ('GPL-3.0', [])}, '허용 밖이거나 라이선스를 알 수 없음: b(GPL-3.0)'),
    ('설치 안 됨', [item('a'), item('b'), item('Out')], {}, '설치되지 않아'),
]
for name, notice, pkgs, want in CODE:
    with tempfile.TemporaryDirectory() as t:
        app(t, notice, pkgs)
        bad, _ = c.check_code(t)
        assert (not bad) if want is None else (len(bad) == 1 and want in bad[0]), (name, bad)
print(f'통과 {10 + len(TABLE) + len(CODE)}건')
