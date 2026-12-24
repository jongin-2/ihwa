#!/usr/bin/env python3
"""큰 글씨(Dynamic Type) 글자 상한 검사 — 공용 원본 ihwa-site/app-kit/scripts/check-text-scale.py(앱에는 impl/scripts/에 글자 그대로 복사, 앱 값 없음).
처음 맵나이츠 3979d19(11-13 — 250곳 → 0곳), 코어가 공용으로 올림.
모든 <Text>·<TextInput>이 글자 배율을 어떻게 받을지 밝혔는지 본다(11-13 AX5에서 약관 동의 단추가 화면 밖으로 밀려 앱을 못 넘긴 사고).

규칙
  R1  여는 태그에 `maxFontSizeMultiplier={…}`(상한)가 있어야 한다 — 상한 필수, 자유 폐지(12-07 종인님 "하한 1배 · 상한 2배", ihwa-design ⑦).
  R2  한 줄 고정(`numberOfLines={1}`)이 아닌 <Text>는 `lineBreakStrategyIOS="hangul-word"`가 있어야 한다(한글 낱말 줄바꿈).
      "standard"도 된다(조건식 안이어도) — UIKit NSParagraphStyle.h NSLineBreakStrategyStandard = 0xFFFF = 한글 어절 우선 + 끝줄 외톨이 밀어내기(11-13 알롱).
  R3  글자 크기 22 이상(style 안 `fontSize: 숫자`)은 상한이 `titleMul(…)`이거나 그 값 이하 숫자여야 한다(자유 금지).
  R4  자유(`allowFontScaling`)인데 한 줄 고정이면 안 된다(커지면 잘리거나 넘침 — 상한 + adjustsFontSizeToFit로).
  R5  `allowFontScaling={false}`는 쓰지 않는다(상한 1로 적는다 — 한 가지 표기). 예외: 같은 태그 style에 `cappedFontSize(`가 있으면
      (크기를 직접 계산 — maxFontSizeMultiplier는 그리기만 줄고 자리는 상한 없이 재서 옆이 밀림, 11-13 주량체커).
  앱 글자 래퍼: 파일이 Text를 'react-native'가 아닌 곳(../components/AppText 등)에서 가져오면 그 <Text>는 래퍼가 hangul-word를 걸고
      적지 않은 것은 자유로 본다 → R2 건너뜀, 자유는 R7 위반(12-07 — 전엔 HIG대로 끝까지 커짐을 허용했음).
  R4 예외: 같은 태그에 adjustsFontSizeToFit(칸 폭에 맞춰 줄어듦) 또는 ellipsizeMode(일부러 말줄임 — iOS 설정 계정 줄 관례)가 있으면(11-13 주량체커).
  주석(// … · /* … */) 안의 <Text> 글자는 태그로 보지 않는다(문자열 안 '//'는 주석 아님).
  R7  값 없는 `allowFontScaling`(자유)·래퍼가 상한 없이 그리는 글자는 금지 — maxFontSizeMultiplier={FONT_CAP.body}(2). 숫자 상한은 2 이하(12-07).
      @expo/ui(SwiftUI) Text는 RN 글자가 아니라 보지 않는다 — Host마다 dynamicTypeSize({ min: 'large', max: … })로 범위를 건다(12-07 알롱).
      하한 1배는 글자 태그가 아니라 앱 시작 때 iOS 글자 크기 범주를 Large 아래로 안 내려가게 하는 방식(원본 알롱 1.1.0 AppDelegate)이라 여기선 보지 않는다.
  R6  한 줄 줄이기(adjustsFontSizeToFit)를 쓰는 <Text>의 style(태그 안이나 같은 파일 StyleSheet)에 lineHeight·고정 height를 직접 두지 않는다
      — iOS에서 글자가 4pt까지 줄어든다(11-13 알롱 69d168c5). 줄 높이가 필요하면 TextFit의 fitBox(줄 높이, 배율)를 같은 태그에.

쓰기
  python3 impl/scripts/check-text-scale.py            전체(위반이 있으면 종료 코드 1)
  python3 impl/scripts/check-text-scale.py <파일…>    그 파일만(코드 폴더 기준 경로나 절대 경로)
  python3 impl/scripts/check-text-scale.py --list     파일별 위반 수만
  python3 impl/scripts/check-text-scale.py --config <qa-config.json 경로>   설정 파일 위치(시험용)
앱 글자 래퍼 태그(12-24 맵나이츠 제안): impl/scripts/qa-config.json에 {"text_wrappers": ["ShyText", …]}를 적으면
  그 이름의 태그(<ShyText …>)도 <Text>와 같은 규칙(R1·R2·R3·R4·R6·R7)으로 본다 — 래퍼가 속성을 그대로 넘기는 앱용(래퍼 안에서 대신 걸어 주는 앱은 적지 않음).
  없거나 비어 있으면 지금과 결과가 똑같다(태그는 <Text>·<TextInput>만).
코드 폴더는 impl/app/src, 없으면 impl/ios/src(차곡). 공용 사본(AppDialog.tsx·TextFit.tsx·LegalDocView.tsx — 파일 이름으로)은 코어 원본에서 고치므로 보지 않는다.
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SRC = next((p for p in (os.path.join(ROOT, 'impl', 'app', 'src'), os.path.join(ROOT, 'impl', 'ios', 'src')) if os.path.isdir(p)), os.path.join(ROOT, 'impl', 'app', 'src'))
SRC_REL = os.path.relpath(SRC, ROOT)
SKIP = {'AppDialog.tsx', 'TextFit.tsx', 'LegalDocView.tsx'}  # 공용 사본 파일 이름(원본 ihwa-site/app-kit)
WRAPPERS = []  # qa-config.json text_wrappers — main()이 채움(식별자 모양만 받음)


def load_wrappers(path):
    """설정 파일의 text_wrappers(글자 래퍼 태그 이름 목록). 파일·키가 없거나 깨졌으면 빈 목록(=지금과 같음)."""
    try:
        names = json.load(open(path, encoding='utf-8')).get('text_wrappers', [])
    except (OSError, ValueError, AttributeError):
        return []
    return [n for n in names if isinstance(n, str) and re.fullmatch(r'[A-Za-z_]\w*', n) and n not in ('Text', 'TextInput')]


def title_mul(size):
    return 1.76 if size >= 34 else 2  # 상한 2배(12-07) — 34pt 이상만 1.76


def mask_comments(src):
    """주석을 같은 길이 공백으로(줄바꿈은 남겨 줄 번호 유지). 따옴표·백틱 문자열 안은 그대로."""
    out, i, n, q = [], 0, len(src), None
    while i < n:
        c = src[i]
        if q:
            out.append(c)
            if c == '\\' and i + 1 < n:
                out.append(src[i + 1]); i += 2; continue
            if c == q:
                q = None
            i += 1; continue
        if c in '\'"`':
            q = c; out.append(c); i += 1; continue
        if src.startswith('//', i):
            j = src.find('\n', i); j = n if j < 0 else j
            out.append(' ' * (j - i)); i = j; continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2); j = n if j < 0 else j + 2
            out.append(re.sub(r'[^\n]', ' ', src[i:j])); i = j; continue
        out.append(c); i += 1
    return ''.join(out)


def open_tags(src):
    """(시작 위치, 태그 이름, 여는 태그 글자) — 중괄호 깊이를 세어 `>`를 찾는다(화살표 함수 `=>` 제외)."""
    # 바로 앞이 식별자 글자·'.'·'$'면 태그가 아니라 TS 제네릭(useRef<Text>(null)·Array<Text>) — 11-18 응원석 오탐
    names = '|'.join(sorted(['TextInput', 'Text'] + WRAPPERS, key=len, reverse=True))
    for m in re.finditer(r'(?<![\w.$])<(' + names + r')(?=[\s/>])', src):
        depth, q = 0, m.end()
        while q < len(src):
            c = src[q]
            if c == '{':
                depth += 1
            elif c == '}':
                depth -= 1
            elif c == '>' and depth == 0 and src[q - 1] != '=':
                break
            q += 1
        yield m.start(), m.group(1), src[m.start():q + 1]


def wrapper_text(src):
    """Text를 react-native가 아닌 모듈(앱 래퍼)에서 가져오는지."""
    for m in re.finditer(r'import\s+(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\})?\s*from\s*[\'"]([^\'"]+)[\'"]', src):
        names = [m.group(1) or ''] + [n.strip().split(' as ')[-1].strip() for n in (m.group(2) or '').split(',')]
        if 'Text' in names and m.group(3) != 'react-native' and not m.group(3).startswith('@expo/ui'):  # SwiftUI 글자는 RN 래퍼 아님 — Host dynamicTypeSize로 범위(12-07 알롱)
            return True
    return False


NESTED = re.compile(r'\b\w+\s*:\s*\{[^{}]*\}')  # style 안 묶음 값(그림자 오프셋 등)


def balanced(src, i):
    """src[i]가 '{' 또는 '('일 때 짝 닫는 괄호까지의 글자."""
    op = src[i]; cl = '}' if op == '{' else ')'; d = 0
    for j in range(i, len(src)):
        if src[j] == op: d += 1
        elif src[j] == cl:
            d -= 1
            if d == 0: return src[i:j + 1]
    return src[i:]


def sheet_styles(src):
    """StyleSheet.create로 만든 변수 이름들과, 그 본문 안 스타일 이름 → 본문(한 단계)."""
    names, body = set(), {}
    for m in re.finditer(r'\b(?:const|let|var)\s+(\w+)\s*=\s*StyleSheet\.create\(', src):
        names.add(m.group(1))
        inner = balanced(src, m.end() - 1)
        body.update(re.findall(r'\b(\w+):\s*\{([^{}]*)\}', inner))
    return names, body


def style_attr(tag):
    """여는 태그의 style={…} 속성 안 글자(없으면 빈 글자)."""
    m = re.search(r'\bstyle=\{', tag)
    return balanced(tag, m.end() - 1) if m else ''


def check(rel, src):
    out = []
    wrap = wrapper_text(src)
    src = mask_comments(src)
    sheets, sheet = sheet_styles(src)  # StyleSheet.create로 만든 변수 이름들, 그 안 스타일 이름 → 본문(한 단계)
    for pos, name, tag in open_tags(src):
        line = src.count('\n', 0, pos) + 1
        capm = re.search(r'maxFontSizeMultiplier=\{([^}]*)\}', tag)
        free = re.search(r'\ballowFontScaling(?!\s*=)', tag) is not None
        one = re.search(r'numberOfLines=\{1\}', tag) is not None
        off = re.search(r'allowFontScaling=\{\s*false\s*\}', tag) is not None
        shown_name = name
        if name in WRAPPERS:
            name = 'Text'  # 설정에 적은 앱 래퍼 태그는 <Text>와 같은 규칙으로(R1·R2). 속성을 래퍼가 대신 걸어 주지 않는 앱용
        wrapped = wrap and name == 'Text' and shown_name == 'Text'
        if wrapped and not capm and not off:
            free = True  # 래퍼 글자: 적지 않으면 자유
        if off and 'cappedFontSize(' not in tag:
            out.append((line, 'R5 allowFontScaling={false} 대신 maxFontSizeMultiplier={1}'))
        if not capm and not free and not off:
            out.append((line, f'R1 <{shown_name}>에 maxFontSizeMultiplier(상한)가 없음'))
        if free and not capm:
            out.append((line, 'R7 자유 금지 — maxFontSizeMultiplier={FONT_CAP.body}, 규칙 ⑧(R7 상한 2배, 12-07)'))
        if capm:
            try:
                if float(capm.group(1)) > 2 + 1e-9:
                    out.append((line, f'R7 상한 {capm.group(1)} > 2 — 일반 화면 상한 2배(12-07)'))
            except ValueError:
                pass
        if capm and free:
            out.append((line, 'R1 상한과 자유를 함께 적음 — 하나만'))
        lbs = re.search(r'lineBreakStrategyIOS=(\"[^\"]*\"|\{[^}]*\})', tag)
        if name == 'Text' and not wrapped and not one and not (lbs and re.search(r'hangul-word|standard', lbs.group(1))):
            out.append((line, 'R2 여러 줄 <Text>에 lineBreakStrategyIOS(hangul-word 또는 standard)가 없음'))
        sizes = [float(x) for x in re.findall(r'fontSize:\s*(\d+(?:\.\d+)?)\b', tag)]
        if sizes and max(sizes) >= 22:
            big = max(sizes)
            if free:
                out.append((line, f'R3 글자 {big:g}pt(22 이상)는 자유 금지 — titleMul({big:g})'))
            elif capm and 'titleMul(' not in capm.group(1):
                try:
                    v = 2.0 if 'FONT_CAP.body' in capm.group(1) else float(capm.group(1))
                    if v > title_mul(big) + 1e-9:
                        out.append((line, f'R3 글자 {big:g}pt 상한 {capm.group(1)} > titleMul({big:g}) = {title_mul(big)}'))
                except ValueError:
                    pass  # 식(변수·함수)은 사람이 본다
        if name == 'Text' and 'adjustsFontSizeToFit' in tag and 'fitBox(' not in tag:
            sty = style_attr(tag)  # style={…} 속성 안만 본다(11-13 알롱 — maxFontSizeMultiplier={FONT_CAP.pill}의 pill을 컨테이너 스타일 pill과 잘못 짝지음)
            sty = NESTED.sub('', sty)  # textShadowOffset: { width, height } 같은 묶음 값 안 height는 고정 높이가 아님(11-13 맵나이츠)
            hit = re.search(r'(?<![\w])(lineHeight|height)\s*:', sty)
            if not hit:
                for obj, k in re.findall(r'\b(\w+)\.(\w+)\b', sty):
                    if obj in sheets and k in sheet and re.search(r'(?<![\w])(lineHeight|height)\s*:', sheet[k]):
                        hit = True; break
            if hit:
                out.append((line, 'R6 한 줄 줄이기 글자 style에 lineHeight·height — fitBox(줄 높이, 배율)로(iOS 4pt 버그)'))
        if free and one and 'adjustsFontSizeToFit' not in tag and 'ellipsizeMode' not in tag:
            out.append((line, 'R4 자유(allowFontScaling)인데 한 줄 고정 — 상한 + adjustsFontSizeToFit로'))
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    only_list = '--list' in sys.argv
    cfg = os.path.join(ROOT, 'impl', 'scripts', 'qa-config.json')
    if '--config' in sys.argv:
        i = sys.argv.index('--config')
        cfg = sys.argv[i + 1] if i + 1 < len(sys.argv) else cfg
        args = [a for a in args if a != cfg]
    WRAPPERS[:] = load_wrappers(cfg)
    files = []
    if args:
        for a in args:
            p = a if os.path.isabs(a) else os.path.join(SRC, a)
            if not os.path.isfile(p):
                p2 = os.path.join(ROOT, a)
                p = p2 if os.path.isfile(p2) else p
            if not os.path.isfile(p):
                print(f'없는 파일: {a}')
                return 2
            files.append(p)
    else:
        for d, _, fs in os.walk(SRC):
            files += [os.path.join(d, f) for f in fs if f.endswith('.tsx')]
    total = 0
    for p in sorted(files):
        rel = os.path.relpath(p, SRC)
        if os.path.basename(rel) in SKIP:
            continue
        v = check(rel, open(p, encoding='utf-8').read())
        total += len(v)
        if only_list:
            if v:
                print(f'{len(v):4d} {rel}')
        else:
            for line, why in v:
                print(f'{SRC_REL}/{rel}:{line}: {why}')
    if total:
        print(f'✗ 큰 글씨 글자 상한 위반 {total}곳 — 고친 법은 이 파일 맨 위 규칙')
        return 1
    print(f'✓ 큰 글씨 글자 상한 — <Text>·<TextInput> 모두 상한(2배 이하)을 밝힘({len(files)}개 파일)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
