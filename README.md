# euclidraw-kice-chart-extension

대한민국 수능·평가원(KICE) 모의고사 **22종 차트(35/35 유형 전체)** 를 [alid / Euclidraw](https://github.com/jiwonMe/alid) 캔버스에서 인터랙티브 애니메이션, 순수 인쇄 SVG, 스튜디오 패널, 코파일럿 도구로 사용할 수 있게 해주는 독립 외부 확장(`apiVersion: 2`, TypeScript)입니다.

[`kice-chart`](https://github.com/jiwonMe/kice-chart) 엔진을 내장하여 호스트의 React만 공유하는 단일 `dist/plugin.js` 번들로 동작합니다.

## 주요 기능

- **22종 전체 KICE 차트 & 프리셋**: 막대·누적·이중축 복합·피라미드·원/도넛·구간별 직선·계단형·주기 파형·연직 분포·산점도·열역학 순환선·상평형·에너지 준위·방사축·수온/염분도·등치선·풍향/풍속·스펙트럼선·단일 수치축·반응 경로·입체 좌표·에너지띠·면적·고지자기 줄무늬·비례 면적 분할도·고도별 분포대·이종 병렬 패널
- **인터랙티브 & 인쇄 SVG 이중 모드**:
  - `interactive`: 스프링·경로 순서(`dasharray`) 입장 애니메이션, 호버 디밍, KICE 서체 규칙(고딕 기본 + `(가)~(하)`/`(ㄱ)~(ㅎ)` 명조 + `Latin Modern Math` 수식) 툴팁, 키보드 탐색
  - `print`: DOM 없이도 100% 결정론적 출판 벡터 SVG 출력 (`renderSvg`)
- **KICE 차트 스튜디오 패널 (`diagram.kice-chart.studio`)**: 분류별 26종 프리셋 탐색·즉시 삽입/전환 + 실시간 검증 JSON 스펙 편집기 + 애니메이션 다시 재생
- **코파일럿 도구 (`workspace.tools`)**: `catalog`, `validate`, `search`, `plan-changes` (`prepareChange` 승인 제안 전용)

## 설치 (alid / Euclidraw)

alid의 **확장 관리 → GitHub에서 확장 설치**에 아래 주소를 입력합니다.

```text
https://github.com/jiwonMe/euclidraw-kice-chart-extension
```

## 개발 및 검증

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm check:dist
```

로컬 alid 호스트에 개발 연결할 때:

```sh
pnpm dev   # 기본 http://127.0.0.1:5175
```
