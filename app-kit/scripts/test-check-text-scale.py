#!/usr/bin/env python3
"""check-text-scale.py 래퍼 태그 시험(12-24) — python3 app-kit/scripts/test-check-text-scale.py, 종료 코드 0이면 통과.
임시 저장소 모양(impl/app/src + impl/scripts)을 만들어 ① 설정 없음 = <Text>만 봄(예전 결과와 같음) ② text_wrappers 있음 = 래퍼도 R1·R2 ③ 깨진 설정은 없는 것과 같음을 본다."""
import json, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = '''import { Text } from 'react-native';
import { ShyText } from '../ShyText';
export const A = () => (<>
  <ShyText style={{ fontSize: 15 }}>래퍼 속성 없음</ShyText>
  <ShyText maxFontSizeMultiplier={2} lineBreakStrategyIOS="hangul-word">래퍼 정상</ShyText>
  <ShyText maxFontSizeMultiplier={2} numberOfLines={1}>래퍼 한 줄</ShyText>
  <ShyTextBox>접두어만 같은 다른 태그</ShyTextBox>
  <Text maxFontSizeMultiplier={2} lineBreakStrategyIOS="hangul-word">기본</Text>
  <Text>기본 속성 없음</Text>
</>);
'''
bad = 0
def run(cfg):
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(f'{d}/impl/app/src'); os.makedirs(f'{d}/impl/scripts')
        open(f'{d}/impl/app/src/a.tsx', 'w', encoding='utf-8').write(SRC)
        script = f'{d}/impl/scripts/check-text-scale.py'
        open(script, 'w', encoding='utf-8').write(open(f'{HERE}/check-text-scale.py', encoding='utf-8').read())
        if cfg is not None:
            open(f'{d}/impl/scripts/qa-config.json', 'w', encoding='utf-8').write(cfg)
        p = subprocess.run([sys.executable, script], capture_output=True, text=True)
        return p.returncode, [l for l in p.stdout.splitlines() if ': ' in l and 'a.tsx' in l]
def check(name, ok):
    global bad
    if not ok: bad += 1
    print('통과' if ok else '실패', name)

rc, out = run(None)
check('설정 없음: <Text>만 봄(속성 없는 <Text> R1·R2 두 곳, 래퍼는 안 봄)', rc == 1 and len(out) == 2 and 'R1 <Text>' in out[0] and not any('ShyText' in l for l in out))
rc2, out2 = run('{"release_mode": "full"}')
check('설정 있어도 text_wrappers 키 없음 = 같은 결과', (rc2, out2) == (rc, out))
rc3, out3 = run('{"text_wrappers": []}')
check('빈 목록 = 같은 결과', (rc3, out3) == (rc, out))
rc4, out4 = run('{ 깨진')
check('깨진 설정 = 같은 결과(멈추지 않음)', (rc4, out4) == (rc, out))
rc5, out5 = run('{"text_wrappers": ["ShyText"]}')
check('래퍼 있음: 속성 없는 <ShyText> R1 잡힘', any('R1 <ShyText>' in l for l in out5))
check('래퍼 있음: R2는 속성 없는 래퍼·속성 없는 <Text> 둘(한 줄 고정·hangul-word 래퍼는 통과)', sum('R2' in l for l in out5) == 2)
check('래퍼 있음: 위반 총 4곳(래퍼 R1·R2, <Text> R1·R2) — 접두어 같은 ShyTextBox는 안 봄', len(out5) == 4 and not any('ShyTextBox' in l for l in out5))
rc6, out6 = run('{"text_wrappers": ["Text", "TextInput", "1bad", 5]}')
check('Text·잘못된 이름은 무시 = 설정 없음과 같음', (rc6, out6) == (rc, out))
sys.exit(bad)
