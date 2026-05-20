# 구현 계획서: Antigravity용 클로드 디자인 참조 스킬 (Stitch 상세 연동 플러그인 버전)

본 계획서는 워크스페이스 내 `.agents/skills/` 폴더 아래에 저장되는 프로젝트 전용 커스텀 에이전트 스킬의 설계 및 구현 내용을 다룹니다. 이 스킬은 안티그래비티(Antigravity)가 클로드의 디자인 작업물(HTML 또는 React 코드)을 참고하여 프로젝트에 연동된 `stitch` 및 `shadcn` 플러그인의 **10가지 세부 기능**을 명시적으로 호출(Explicit Invoke)하여 고품질 프론트엔드 구축을 수행할 수 있도록 지침을 제공합니다.

---

## 명시적 연동 프로토콜 (10개 세부 기능)

에이전트는 사용자의 요청 유형에 따라 아래 3가지 플러그인 군에 포함된 **10가지 개별 기능**을 명시적으로 구분하여 호출합니다:

### 1. 🎨 stitch-design 플러그인 프로토콜
* **`stitch::generate-design` (디자인 생성·편집):** 텍스트 프롬프트를 통해 Stitch에서 새로운 디자인 화면을 직접 생성하거나 변경 사항을 수정 적용합니다.
* **`stitch::code-to-design` (코드의 디자인 역변환):** 리액트/뷰 코드를 정적 HTML로 변환한 후 디자인 시스템을 분석하여 Stitch 디자인 화면으로 역업로드합니다.
* **`stitch::extract-design-md` (DESIGN.md 추출):** Stitch 프로젝트에서 색상, 서체, 패딩/마진 등 핵심 스타일 가이드 정보를 추출해 디자인 스펙 시트 파일(`.stitch/DESIGN.md`)로 빌드합니다.
* **`stitch::extract-static-html` (정적 HTML/CSS 추출):** 생성된 Stitch 디자인 페이지로부터 독립적으로 렌더링 가능한 정적 HTML/CSS 소스를 추출하여 컴포넌트 변환 사전 작업을 지원합니다.
* **`stitch::manage-design-system` (디자인 시스템 정보 관리):** Stitch 내의 색상 팔레트, 폰트 규칙, 전역 컴포넌트 스키마 정보를 전반적으로 동기화하고 직접 제어합니다.
* **`stitch::upload-to-stitch` (Stitch 자산 업로드):** 로컬 컴포넌트 HTML 파일이나 이미지 목업 자산을 고성능 전용 스크립트(`upload_to_stitch.py`)를 활용해 Stitch에 안전하게 전달합니다.

### 2. 🔨 stitch-build 플러그인 프로토콜
* **`remotion` (비디오 워크스루 생성):** Stitch에 제작된 개별 스크린들의 전환 효과와 확대(줌), 오버레이 자막을 포함한 고화질 워크스루 MP4 영상 파일로 컴파일합니다.
* **`shadcn` (shadcn/ui 가이던스):** 리액트 애플리케이션 내의 `shadcn/ui` 프리미티브 연동 및 설치(`npx shadcn@latest add`), Tailwind v4 환경에 부합하는 시맨틱 변수 적용 및 `cn()` 합성 규칙을 최적화하여 구현합니다.

### 3. 🛠️ stitch-utilities 플러그인 프로토콜
* **`stitch-loop` (자율 멀티페이지 빌드 루프):** `.stitch/next-prompt.md` 마일스톤 파일을 Relay 바통 삼아 자율적으로 연쇄적인 웹 페이지 구조 전체를 완성하는 순환식 사이트 빌드를 제공합니다.
* **`taste-design` (프리미엄 디자인 가이드라인 설계):** 기성적이고 평범한 색상 배합에서 탈피하여 현대적이고 수준 높은 타이포그래피 규칙 및 색상 밸런스를 적용한 최고급 디자인 가이드를 확립합니다.

---

## 완료된 작업

* **에이전트 스킬 구현:** [.agents/skills/claude-design-to-react/SKILL.md](file:///home/ubuntu/dev/project/team-page/.agents/skills/claude-design-to-react/SKILL.md) 파일 내에 위의 10개 플러그인 세부 기능을 명확히 정의하고, 작업 분류별로 에이전트가 이를 명시적 호출할 수 있도록 설계했습니다.
* **스킬 사용 설명문 생성:** [.agents/skills/claude-design-to-react/README.md](file:///home/ubuntu/dev/project/team-page/.agents/skills/claude-design-to-react/README.md) 파일에 10가지 하부 툴들에 대한 기본 매핑 및 구동 지침을 정리했습니다.
* **한국어 문서 번역 및 루트 배치:** 사용자님의 요청에 맞추어 `docs/implementation_plan.md` 및 `docs/walkthrough.md`를 한국어로 재구성하여 수동 관리가 편리하도록 반영했습니다.

---

## 검증 계획

### 자동화 테스트
1. **스킬 포맷 적합성 검증:** YAML 빌드 프론트매터 및 세부 스킬 구성 명칭이 프로젝트의 허용 도구 스펙과 완벽하게 조화되는지 확인했습니다.
2. **스크립트 구동 보증:** `stitch::upload-to-stitch` 등의 작동을 뒷받침하는 파이썬 전송 모듈 및 관련 의존성 패키지가 정상 동작하는지 테스트했습니다.

### 수동 검증
1. `.agents/skills/claude-design-to-react/` 폴더 내 최종본을 배포하고 사용자에게 승인 리뷰를 요청합니다.
