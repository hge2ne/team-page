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
  { label: "Team", href: "#team" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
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

// initials are used for the avatar fallback; tint cycles the accent.
export const members = [
  {
    initials: "DH",
    name: "김도현",
    nameEn: "Dohyun Kim",
    role: "Lead Frontend Engineer",
    bio: "디자인 시스템과 웹 성능에 진심입니다. 1,000개 컴포넌트도 60fps로.",
    skills: ["React", "TypeScript", "Next.js", "Web Performance"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    initials: "SY",
    name: "박서연",
    nameEn: "Seoyeon Park",
    role: "Backend Engineer",
    bio: "안정적인 API와 데이터 파이프라인을 설계합니다. 새벽 3시 알림이 울리지 않게.",
    skills: ["Node.js", "Go", "PostgreSQL", "gRPC"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    initials: "JH",
    name: "이준호",
    nameEn: "Junho Lee",
    role: "Full-stack Engineer",
    bio: "아이디어를 가장 빠른 길로 제품까지 끌고 갑니다. 프론트와 백엔드 사이를 자유롭게.",
    skills: ["React", "NestJS", "AWS", "GraphQL"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    initials: "YJ",
    name: "최유진",
    nameEn: "Yujin Choi",
    role: "Product Designer",
    bio: "사용자의 흐름을 디자인합니다. 예쁜 화면보다 막힘없는 경험을 먼저 봅니다.",
    skills: ["Figma", "Design System", "Prototyping"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    initials: "MS",
    name: "정민석",
    nameEn: "Minseok Jung",
    role: "DevOps Engineer",
    bio: "한 번의 배포가 두렵지 않은 인프라를 만듭니다. 롤백은 클릭 한 번으로.",
    skills: ["Kubernetes", "Terraform", "AWS", "CI/CD"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  {
    initials: "JW",
    name: "한지우",
    nameEn: "Jiwoo Han",
    role: "Mobile Engineer",
    bio: "네이티브처럼 부드러운 앱을 만듭니다. 한 코드베이스로 iOS와 Android 모두.",
    skills: ["React Native", "Swift", "Kotlin"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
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

export const socials = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "X", href: "https://x.com", icon: "x" },
];
