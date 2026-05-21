// All copy for the ORBIT team page. Placeholder content — swap freely.

export const team = {
  name: "ORBIT",
  wordmark: "ORBIT",
  tagline: "제품을 만드는 엔지니어 팀",
  // Hero headline is split so one fragment can carry the accent color.
  heroLead: "쓰이는 소프트웨어를",
  heroAccent: "끝까지",
  heroTail: "만듭니다.",
  heroSub:
    "ORBIT은 서울을 기반으로 웹·모바일·인프라를 함께 다루는 6인 제품 엔지니어링 팀입니다. 빠르게 만들고, 끝까지 책임지고, 측정 가능한 결과로 증명합니다.",
  email: "hello@orbit.team",
  location: "Seoul, KR",
  availability: "2025 Q3 새 프로젝트 협업 가능",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const ticker = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Go",
  "Kubernetes",
  "AWS",
  "PostgreSQL",
  "GraphQL",
  "React Native",
  "Terraform",
  "Figma",
];

export const stats = [
  { value: "2019", label: "팀 결성", suffix: "" },
  { value: "42", label: "출시한 프로젝트", suffix: "+" },
  { value: "6", label: "전문 엔지니어", suffix: "" },
  { value: "17", label: "함께한 파트너", suffix: "" },
];

export const aboutManifesto = [
  "우리는 화면 뒤의 시스템까지 책임지는 팀입니다.",
  "기획 단계의 작은 결정이 6개월 뒤의 운영 비용을 바꾼다는 걸 알기에, 설계와 측정에 시간을 아끼지 않습니다.",
];

export const aboutValues = [
  {
    title: "끝까지 책임집니다",
    desc: "출시가 끝이 아니라 시작이라고 봅니다. 배포 이후의 지표와 장애까지 함께 챙깁니다.",
  },
  {
    title: "측정으로 말합니다",
    desc: "감이 아니라 숫자로 결정합니다. 성능·전환·안정성을 대시보드로 추적합니다.",
  },
  {
    title: "빠르게, 그러나 단단하게",
    desc: "프로토타입은 하루 만에. 다만 프로덕션 코드는 테스트와 리뷰를 거칩니다.",
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue", "Zustand"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Go", "NestJS", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    label: "Infra / DevOps",
    items: ["AWS", "Kubernetes", "Docker", "Terraform", "GitHub Actions"],
  },
  {
    label: "Design",
    items: ["Figma", "Design System", "Framer", "Prototyping"],
  },
];

export const projects = [
  {
    name: "Atlas",
    category: "Fintech",
    year: "2024",
    desc: "실시간 포트폴리오 분석 대시보드. 수천 개의 자산 시세를 끊김 없이 시각화합니다.",
    tags: ["React", "D3.js", "WebSocket"],
    metric: "p95 응답 120ms",
  },
  {
    name: "Loop Commerce",
    category: "Commerce",
    year: "2023",
    desc: "월 100만 트래픽을 견디는 헤드리스 커머스 플랫폼으로 리플랫폼했습니다.",
    tags: ["Next.js", "GraphQL", "AWS"],
    metric: "전환율 +24%",
  },
  {
    name: "Pulse",
    category: "Collaboration",
    year: "2024",
    desc: "동시 편집 화이트보드. CRDT 기반으로 충돌 없는 실시간 협업을 구현했습니다.",
    tags: ["Go", "WebSocket", "CRDT"],
    metric: "동접 5k+",
  },
  {
    name: "Care+",
    category: "Healthcare",
    year: "2023",
    desc: "병원 예약과 사전 문진을 한 번에. 60대 사용자도 막힘없는 모바일 경험.",
    tags: ["React Native", "NestJS"],
    metric: "앱스토어 4.8★",
  },
  {
    name: "Nova DS",
    category: "Design System",
    year: "2022",
    desc: "사내 40여 개 컴포넌트를 담은 디자인 시스템. 신규 화면 개발 속도를 끌어올렸습니다.",
    tags: ["Storybook", "Tailwind"],
    metric: "개발 속도 2.3×",
  },
  {
    name: "Insight",
    category: "Data / ML",
    year: "2025",
    desc: "사용자 행동을 예측하는 분석 플랫폼. 이탈 가능성이 높은 고객을 미리 찾아냅니다.",
    tags: ["Python", "FastAPI", "BigQuery"],
    metric: "이탈 예측 정확도 91%",
  },
];

// How we work — a four-step delivery method (Process section).
export const processSteps = [
  {
    index: "01",
    en: "Discover",
    title: "문제부터 정의합니다",
    desc: "무엇을 만들지보다 왜 만드는지를 먼저 맞춥니다. 인터뷰와 데이터로 진짜 문제를 좁히고, 성공을 숫자로 정의합니다.",
    points: ["문제·가설 정의", "사용자·데이터 리서치", "성공 지표 합의"],
  },
  {
    index: "02",
    en: "Design",
    title: "화면과 시스템을 함께 설계",
    desc: "빠른 프로토타입으로 방향을 검증합니다. UI와 아키텍처, 그리고 측정 계획을 같은 테이블에서 정합니다.",
    points: ["정보구조·프로토타입", "아키텍처 설계", "측정 계획 수립"],
  },
  {
    index: "03",
    en: "Build",
    title: "짧게 만들고 매일 배포",
    desc: "1~2주 단위 스프린트로 만듭니다. 모든 코드는 테스트와 리뷰를 거쳐 프로덕션에 오릅니다.",
    points: ["1~2주 스프린트", "테스트·코드리뷰", "지속적 배포"],
  },
  {
    index: "04",
    en: "Measure",
    title: "출시는 시작입니다",
    desc: "지표를 추적하고 실험으로 검증합니다. 배운 것을 다음 사이클로 되돌려 제품을 끝까지 끌어올립니다.",
    points: ["지표·로그 추적", "A/B 실험", "개선 루프"],
  },
];

// Working principles & rituals (Culture section). icon = lucide-react name.
export const principles = [
  {
    icon: "MessageSquare",
    title: "비동기 우선",
    desc: "회의는 최소로. 결정과 맥락은 글로 남겨 누구나, 언제든 따라올 수 있게 합니다.",
  },
  {
    icon: "GitPullRequest",
    title: "모든 코드는 리뷰",
    desc: "머지 전 동료 리뷰는 예외 없는 약속입니다. 코드 품질은 개인이 아닌 팀의 책임입니다.",
  },
  {
    icon: "Presentation",
    title: "금요일 데모데이",
    desc: "매주 금요일, 만든 것을 직접 보여줍니다. 진행은 말이 아니라 작동하는 화면으로 증명합니다.",
  },
  {
    icon: "FileText",
    title: "결정은 문서로",
    desc: "중요한 선택은 기록으로 남깁니다. 6개월 뒤의 우리가 '왜 이렇게 했지'를 묻지 않도록.",
  },
  {
    icon: "BellRing",
    title: "온콜은 함께",
    desc: "장애 대응은 분담합니다. 한 사람의 새벽이 아니라 팀의 시스템으로 안정성을 지킵니다.",
  },
  {
    icon: "GraduationCap",
    title: "배움에 투자",
    desc: "매주 학습 시간을 보장합니다. 어제보다 나은 도구와 방법을 계속 들여옵니다.",
  },
];

// Milestones from founding to now (Timeline / Journey section).
export const timeline = [
  { year: "2019", title: "ORBIT 결성", desc: "네 명의 엔지니어가 모여 첫 제품을 출시했습니다." },
  { year: "2020", title: "첫 B2B 파트너십", desc: "기업 고객과 장기 협업을 시작하고 팀을 6인으로 확장했습니다." },
  { year: "2021", title: "Nova 디자인 시스템", desc: "사내 40여 컴포넌트를 담은 디자인 시스템으로 개발 속도를 끌어올렸습니다." },
  { year: "2022", title: "누적 20개 출시 돌파", desc: "핀테크부터 헬스케어까지, 다양한 도메인의 제품을 운영했습니다." },
  { year: "2023", title: "대규모 리플랫폼", desc: "월 100만 트래픽 커머스를 헤드리스로 리플랫폼해 전환율을 24% 끌어올렸습니다." },
  { year: "2024", title: "실시간 제품군 확장", desc: "실시간 분석·협업 제품(Atlas·Pulse)을 출시했습니다." },
  { year: "2025", title: "데이터·ML로 확장", desc: "행동 예측 분석 플랫폼(Insight)으로 영역을 넓히고 있습니다." },
];

// What we offer (Services section). icon = lucide-react name.
export const services = [
  {
    icon: "Rocket",
    en: "Build 0 → 1",
    title: "제품 개발",
    desc: "아이디어 검증부터 첫 출시까지. 디자인·프론트·백엔드·인프라를 한 팀이 끝까지 책임집니다.",
    deliverables: ["MVP 설계", "디자인·개발", "출시·운영"],
  },
  {
    icon: "Repeat",
    en: "Renew",
    title: "리뉴얼·리플랫폼",
    desc: "느려진 레거시를 안정적으로 들어냅니다. 트래픽이 늘어도 견디는 구조로 다시 짭니다.",
    deliverables: ["점진적 마이그레이션", "성능·안정화", "무중단 전환"],
  },
  {
    icon: "Compass",
    en: "Advise",
    title: "기술 자문",
    desc: "아키텍처 리뷰부터 코드 문화, 채용까지. 짧은 자문으로 방향을 빠르게 잡아드립니다.",
    deliverables: ["아키텍처 진단", "코드·프로세스 리뷰", "기술 로드맵"],
  },
  {
    icon: "Users",
    en: "Augment",
    title: "팀 증강",
    desc: "기존 팀에 합류해 속도를 더합니다. 우리 방식을 강요하지 않고 팀의 리듬에 맞춥니다.",
    deliverables: ["전문 인력 합류", "스프린트 가속", "지식 이전"],
  },
];

// Partner / client wordmarks (Clients section). Text-only logo wall.
export const clients = [
  "Northwind",
  "Daon",
  "Loop",
  "Medibridge",
  "Nimbus",
  "Hanwool",
  "Studio K",
  "Vela",
  "Quanta",
  "Onda",
];

// Why ORBIT — comparison matrix (Why section).
export const compareCriteria = [
  { label: "책임 범위", orbit: "기획 → 운영 전체", agency: "개발 위주", freelancer: "할당 업무" },
  { label: "출시 속도", orbit: "1~2주 스프린트", agency: "월 단위", freelancer: "가변적" },
  { label: "운영·장애 대응", orbit: "온콜 · SLA", agency: "별도 계약", freelancer: "없음" },
  { label: "기술 폭", orbit: "웹·모바일·인프라", agency: "분업 구조", freelancer: "단일 영역" },
  { label: "측정·지표", orbit: "대시보드 추적", agency: "보고서", freelancer: "제한적" },
];

// Domain expertise cards (Capabilities section). icon = lucide-react name.
export const capabilities = [
  { icon: "Landmark", domain: "핀테크", en: "Fintech", desc: "실시간 시세·정산과 규제 대응. 보안과 정확성이 최우선인 영역." },
  { icon: "ShoppingCart", domain: "커머스", en: "Commerce", desc: "대규모 트래픽·결제·검색. 전환율을 끌어올리는 프론트엔드." },
  { icon: "HeartPulse", domain: "헬스케어", en: "Healthcare", desc: "예약·문진·접근성. 누구나 막힘없이 쓰는 모바일 경험." },
  { icon: "Database", domain: "데이터·ML", en: "Data & ML", desc: "수집·파이프라인·예측. 사용자 행동을 미리 읽는 분석." },
  { icon: "Radio", domain: "실시간 협업", en: "Realtime", desc: "동시 편집·동기화. 충돌 없는 실시간 협업 시스템." },
  { icon: "Building2", domain: "B2B SaaS", en: "Platform", desc: "멀티테넌시·권한·연동. 기업용으로 견고한 플랫폼." },
];

// Client-facing engagement phases (Engagement section).
export const engagement = [
  { step: "01", title: "인트로 콜", duration: "30분", desc: "문제와 목표를 듣고 서로 맞는지 확인합니다." },
  { step: "02", title: "제안 · 견적", duration: "3~5일", desc: "범위·일정·비용을 담은 제안서를 드립니다." },
  { step: "03", title: "킥오프", duration: "1주", desc: "팀 세팅, 접근 권한, 첫 마일스톤을 정합니다." },
  { step: "04", title: "스프린트", duration: "2주 단위", desc: "격주 데모로 진행 상황을 투명하게 공유합니다." },
  { step: "05", title: "출시 · 핸드오프", duration: "협의", desc: "운영 이관 또는 지속 운영으로 마무리합니다." },
];

// What clients receive (Deliverables section). icon = lucide-react name.
export const deliverables = [
  { icon: "Code", title: "운영 가능한 코드베이스", desc: "테스트와 문서를 포함한, 바로 운영 가능한 코드." },
  { icon: "Palette", title: "디자인 시스템 · UI 키트", desc: "재사용 가능한 컴포넌트와 토큰 정의." },
  { icon: "FileText", title: "아키텍처 · 결정 문서", desc: "왜 그렇게 만들었는지 남기는 ADR." },
  { icon: "Gauge", title: "운영 대시보드 · 지표", desc: "성능·전환·안정성을 추적하는 대시보드." },
  { icon: "Workflow", title: "배포 파이프라인", desc: "한 번의 클릭으로 배포·롤백되는 CI/CD." },
  { icon: "BookOpen", title: "인수인계 · 온보딩 가이드", desc: "다음 사람이 막힘없이 이어받는 문서." },
];

// Quality & security commitments (Quality section). icon = lucide-react name.
export const guarantees = [
  { icon: "GitPullRequest", label: "코드 품질", value: "100% 동료 리뷰 · 자동 테스트·린트·빌드 검증" },
  { icon: "ShieldCheck", label: "보안", value: "최소 권한 · 시크릿 관리 · 정기 취약점 점검" },
  { icon: "Activity", label: "안정성", value: "온콜 대응 · 1클릭 롤백 · 가동률 99.9% 목표" },
  { icon: "FileCheck", label: "컴플라이언스", value: "개인정보·접근권한 정책 준수 · 감사 로그" },
];

// Now / Next / Later direction (Roadmap section).
export const roadmap = [
  { horizon: "Now", title: "AI를 개발 워크플로에 통합", desc: "설계·코드리뷰·테스트에 AI를 깊이 끼워 넣어 속도와 품질을 동시에." },
  { horizon: "Next", title: "데이터·ML 역량 확대", desc: "예측형 제품을 더 잘 만들기 위해 데이터 파이프라인과 ML 인프라를 강화." },
  { horizon: "Later", title: "오픈소스 디자인 시스템", desc: "사내에서 검증한 컴포넌트 시스템을 공개해 커뮤니티와 나눕니다." },
];

// In-depth project case study (Case Study section).
export const caseStudy = {
  category: "Commerce",
  year: "2023",
  name: "Loop Commerce",
  tags: ["Next.js", "GraphQL", "AWS"],
  challenge:
    "모놀리식 커머스가 트래픽 급증에 무너지기 직전이었습니다. 페이지는 느렸고, 한 번의 배포가 두려운 상태였습니다.",
  approach:
    "헤드리스로 점진적 리플랫폼. Next.js 프론트와 GraphQL 게이트웨이로 한 조각씩 갈아끼우며 무중단으로 전환했습니다.",
  result:
    "전환율이 24% 오르고 피크 트래픽을 흔들림 없이 소화했습니다. 배포는 하루 수 회로 늘었습니다.",
  metrics: [
    { value: "+24%", label: "전환율" },
    { value: "100만", label: "월 트래픽" },
    { value: "180ms", label: "p95 응답" },
    { value: "10×", label: "배포 빈도" },
  ],
};

// Outcome & relationship metrics (Impact section).
export const impact = [
  { value: "92", suffix: "%", label: "재계약률", sub: "한 번 일하면 다시 찾습니다" },
  { value: "14", suffix: "개월", label: "평균 협업 기간", sub: "장기 파트너십 중심" },
  { value: "70", suffix: "", label: "추천 점수 (NPS)", sub: "업계 상위 수준" },
  { value: "2.1", suffix: "×", label: "평균 성능 개선", sub: "리뉴얼 프로젝트 기준" },
];

// Awards, certifications, media (Recognition section).
export const recognition = [
  { year: "2024", title: "Korea Design Award — 디지털 프로덕트", issuer: "한국디자인진흥원" },
  { year: "2023", title: "Awwwards Honorable Mention", issuer: "Awwwards" },
  { year: "2023", title: "AWS 파트너 인증", issuer: "Amazon Web Services" },
  { year: "2022", title: "올해의 협력 스튜디오", issuer: "스타트업 얼라이언스" },
];
export const featuredIn = ["TechCrunch", "아웃스탠딩", "요즘IT", "EO"];

// Engagement plans (Pricing section).
export const plans = [
  {
    name: "프로젝트",
    en: "Project",
    note: "고정 범위 · 일회성",
    features: ["고정 범위·일정", "전담 팀 구성", "출시까지 책임", "1개월 무상 안정화"],
    popular: false,
  },
  {
    name: "리테이너",
    en: "Retainer",
    note: "월 단위 · 지속",
    features: ["지속 개발·운영", "우선 지원·온콜", "유연한 범위 조정", "분기 로드맵 동행"],
    popular: true,
  },
  {
    name: "자문",
    en: "Advisory",
    note: "세션 · 시간 단위",
    features: ["아키텍처 리뷰", "코드·프로세스 진단", "기술 로드맵", "채용·조직 자문"],
    popular: false,
  },
];

// Where we work (Locations section).
export const locations = {
  hq: { city: "Seoul, KR", detail: "성수동 오피스 · KST (UTC+9)", note: "주 2회 모이는 하이브리드" },
  remote: {
    title: "Remote-friendly",
    detail: "국내 어디서나, 비동기 우선",
    points: ["문서로 소통", "겹치는 협업 시간 확보", "온라인 우선 미팅"],
  },
};

export const socials = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "X", href: "https://x.com", icon: "x" },
];
