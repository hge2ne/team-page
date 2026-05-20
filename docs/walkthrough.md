# 워크스루: 커스텀 에이전트 스킬 생성 및 복원 완료 (10대 플러그인 기능 탑재)

워크스페이스 내 `.agents/skills` 폴더 아래에 프로젝트 전용 커스텀 에이전트 스킬을 성공적으로 구축 및 복원하고, **10가지 Stitch 플러그인 하부 기능**을 개별적이고 명시적으로 호출할 수 있도록 설계 완료했습니다.

## 변경된 사항

### 1. 스킬 파일 고도화 및 복원 완료
- **[.agents/skills/claude-design-to-react/SKILL.md](file:///home/ubuntu/dev/project/team-page/.agents/skills/claude-design-to-react/SKILL.md)**
  - 에이전트가 각 작업 지시 시 참고하여 작동할 핵심 스킬 지침 파일입니다.
  - 첨부해주신 **10가지 하부 툴 및 세부 플러그인 기능**을 명시적으로 구분하여 호출하도록 연동 규격을 완성했습니다.
- **[.agents/skills/claude-design-to-react/README.md](file:///home/ubuntu/dev/project/team-page/.agents/skills/claude-design-to-react/README.md)**
  - 본 스킬의 3가지 핵심 플러그인 분류군(stitch-design, stitch-build, stitch-utilities)에 포함되는 10대 도구의 정의 및 호출 안내서입니다.

### 2. 10가지 세부 기능 연동 설계 내용

#### 🎨 stitch-design 플러그인 (디자인 중심 기능)
1. **`stitch::generate-design`**: 클로드의 텍스트 기반 레이아웃 기획을 프롬프트 형태로 가공하여 Stitch 상에서 화면을 자율 생성 및 편집합니다.
2. **`stitch::code-to-design`**: 로컬에 구현된 프론트엔드 코드(React 등)를 역분석하여 Stitch 디자인 화면으로 변환 등록합니다.
3. **`stitch::extract-design-md`**: Stitch에 설계된 토큰 정보를 추출해 일관된 스펙인 `.stitch/DESIGN.md`를 생산합니다.
4. **`stitch::extract-static-html`**: 디자인 결과물에서 순수 정적 HTML/CSS 코드를 산출하여 퍼블리싱 및 중간 리뷰 작업을 수행합니다.
5. **`stitch::manage-design-system`**: 팔레트, 폰트 및 공통 디자인 가이드를 전역 동기화 및 관리합니다.
6. **`stitch::upload-to-stitch`**: 대용량 제한 문제를 우회하여 시안 및 에셋을 Stitch 저장소에 고화질로 직관적으로 업로드합니다.

#### 🔨 stitch-build 플러그인 (빌드 및 컴포넌트 통합 기능)
7. **`remotion`**: 빌드된 화면 간의 동적 효과 및 줌 인/아웃, 자막을 융합한 고품질 워크스루 비디오(MP4) 데모를 렌더링합니다.
8. **`shadcn`**: `shadcn/ui` 프리미티브 설치와 Tailwind v4 연동 규칙, 시맨틱 병합(`cn()`) 컨벤션을 통해 React 코드를 최적화합니다.

#### 🛠️ stitch-utilities 플러그인 (자율 워크플로우 및 품질 향상 기능)
9. **`stitch-loop`**: 태스크 릴레이 바통(`next-prompt.md`)을 전달하며 멀티페이지를 연속해서 완성하는 순환 자동화 사이트 빌드를 제공합니다.
10. **`taste-design`**: 상투적인 UI 템플릿을 지양하고 극상의 타이포그래피와 색조 배합 가이드라인을 강제하여 최종 시각 품질을 끌어올립니다.

### 3. 프로젝트 루트 문서 고도화 (docs/)
- 변경 사항 추적 및 관리를 편리하게 할 수 있도록 구현 계획서(`implementation_plan.md`)와 최종 결과 정리 파일(`walkthrough.md`)을 한글화하여 프로젝트 워크스페이스의 `docs/` 폴더 내에 최신화해 두었습니다.

---

## 에이전트 스킬 작동 프로세스

에이전트가 본 스킬을 로드하여 실행할 때의 단계별 흐름은 다음과 같습니다:
1. **스킬 선택 질문 단계:** 에이전트가 작업을 개시하기 전, 명시된 **10대 도구** 중 요구사항에 맞는 프로토콜을 판단하여 사용자에게 동의 및 선택을 요청합니다.
2. **명시적 호출 로그 연동:** 작업 전개 중, 어떤 플러그인 툴(예: `stitch::extract-design-md`를 활용한 토큰 수집 등)을 호출하는지 실시간 피드백 창에 명확히 표기합니다.
3. **최종 코드 생성 및 정밀 조율:** `shadcn`과 `taste-design` 지침을 교차 준수하여, 시각적 아름다움과 우수한 정적 마크업 품질을 모두 충족하는 React 프론트엔드 모듈을 컴파일합니다.
