// All copy for the MAEKr team page. Placeholder content — swap freely.

import damdamHero from "@/assets/work/damdam-wood/hero.png";
import damdamFig02 from "@/assets/work/damdam-wood/fig-02.png";
import damdamFig03 from "@/assets/work/damdam-wood/fig-03.png";
import damdamFig04 from "@/assets/work/damdam-wood/fig-04.png";
import damdamFig05 from "@/assets/work/damdam-wood/fig-05.png";
import vtopiaHero from "@/assets/work/vtopia/hero.png";
import vtopiaFig02 from "@/assets/work/vtopia/fig-02.png";
import vtopiaFig03 from "@/assets/work/vtopia/fig-03.png";
import vtopiaFig04 from "@/assets/work/vtopia/fig-04.png";
import vtopiaFig05 from "@/assets/work/vtopia/fig-05.png";

export const team = {
  name: "MAEKr",
  wordmark: "MAEKr",
  tagline: "제품을 만드는 엔지니어 팀",
  // Hero headline is split so one fragment can carry the accent color.
  heroLead: "쓰이는 소프트웨어를",
  heroAccent: "끝까지",
  heroTail: "만듭니다.",
  heroSub:
    "MAEKr은 서울을 기반으로 웹·모바일·인프라를 함께 다루는 6인 제품 엔지니어링 팀입니다. 빠르게 만들고, 끝까지 책임지고, 측정 가능한 결과로 증명합니다.",
  email: "hello@maekr.team",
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
    slug: "damdam-wood",
    name: "담담우드",
    category: "Commerce",
    year: "2026",
    desc: "Next.js·NestJS·공유 타입 모노레포로 상품·결제·재고·CMS까지 커머스 전 도메인을 혼자 설계·운영하는 풀스택 프로젝트입니다.",
    tags: ["Next.js 15", "NestJS 10", "TypeORM", "pnpm"],
    metric: "도메인 9+ 통합",
    summary:
      "Next.js 웹과 NestJS API, 공유 타입 패키지를 단일 모노레포로 묶어 상품·장바구니·주문·NaverPay 결제·재고·커뮤니티·CMS·어드민까지 커머스 전 도메인을 혼자 설계하고 운영 중인 풀스택 프로젝트입니다.",
    role: "1인 풀스택 — 기획·설계·구현·배포·운영",
    timeline: "운영 중",
    teamSize: "솔로",
    liveUrl: "https://damdamwood.co.kr/",
    heroImage: damdamHero,
    heroCaption: "FIG.01 — 담담공방 브랜드 홈, 메인 비주얼",
    challenge:
      "혼자서 상품·결제·재고·커뮤니티·CMS까지 커머스 전 도메인을 일관되게 설계·운영해야 했습니다. 도메인이 흩어지면 작은 변경에도 사이드 이펙트가 누적되고, 셀프 호스팅 환경에서는 배포·장애 대응까지 한 사람이 책임져야 했습니다.",
    approach:
      "pnpm workspace 단일 모노레포에 web·api·shared 타입을 묶어 도메인 경계를 코드로 강제했습니다. 핵심 도메인은 가격 스냅샷·상태 이력·재고 조정 이력 같은 감사 단서를 함께 남기도록 설계했고, Cloudflare Tunnel·PM2·GitHub Actions로 main 푸시부터 헬스체크까지 무중단 자동화 파이프라인을 깔았습니다.",
    result:
      "한 코드베이스에서 상품·장바구니·주문·결제·재고·커뮤니티·CMS·어드민이 모두 굴러가며, main 푸시 한 번으로 서버 동기화·PM2 재시작·헬스체크까지 자동 완결됩니다. 코드 품질·API/쿼리 감사 문서로 위험과 개선 우선순위를 명문화해 1인 운영의 한계를 단계적으로 보완하고 있습니다.",
    metrics: [
      { value: "1인", label: "풀스택 운영" },
      { value: "9+", label: "통합 커머스 도메인" },
      { value: "3", label: "모노레포 패키지" },
      { value: "자동", label: "배포·헬스체크" },
    ],
    process: [
      {
        week: "Phase 01",
        title: "모노레포 설계",
        desc: "pnpm workspace로 apps/web(Next.js 15 App Router) · apps/api(NestJS 10 · TypeORM · SQLite) · packages/shared 타입을 한 리포에서 일관되게 굴리도록 경계를 정했습니다.",
      },
      {
        week: "Phase 02",
        title: "커머스 도메인 구현",
        desc: "상품·옵션, 장바구니(가격 스냅샷), 주문 관리·상태 이력, NaverPay 결제 provider, 재고 조정 이력, 세션 인증, 업로드 티켓 2단계 스토리지를 한 코드베이스에서 완결했습니다.",
      },
      {
        week: "Phase 03",
        title: "커뮤니티·CMS 통합",
        desc: "고객 피드(좋아요·댓글)와 공지·FAQ를 같은 어드민 화면에서 모더레이션하도록 단일 CMS 도메인으로 묶었습니다.",
      },
      {
        week: "Phase 04",
        title: "셀프 호스팅 운영 파이프라인",
        desc: "Cloudflare Tunnel로 외부 도메인을 로컬 포트에 연결하고, GitHub Actions로 main 푸시 → 서버 동기화 → PM2 재시작 → 헬스체크까지 자동화했습니다.",
      },
      {
        week: "Phase 05",
        title: "감사 기반 품질 루틴",
        desc: "코드 품질·API/쿼리 감사 문서로 위험 항목과 개선 우선순위를 명문화하고, 이를 따라 단계적으로 보완합니다.",
      },
    ],
    stack: [
      { label: "Frontend", items: ["Next.js 15", "App Router", "TypeScript"] },
      { label: "Backend", items: ["NestJS 10", "TypeORM", "SQLite"] },
      { label: "Workspace", items: ["pnpm workspace", "shared types"] },
      { label: "Payments", items: ["NaverPay provider"] },
      { label: "Infra / Ops", items: ["Cloudflare Tunnel", "PM2", "GitHub Actions"] },
    ],
    decisions: [
      "단일 모노레포 + 공유 타입으로 도메인 경계를 코드로 강제",
      "장바구니에 가격 스냅샷, 재고에 조정 이력을 남겨 감사 단서 확보",
      "업로드는 티켓 → 스토리지 2단계로 분리해 권한 누수 차단",
      "main 푸시 → 서버 동기화 → PM2 재시작 → 헬스체크까지 무중단 자동 파이프라인",
      "코드 품질·API/쿼리 감사 문서로 1인 운영의 사각지대를 명문화",
    ],
    gallery: [
      { src: damdamFig02, caption: "FIG.02 — 원목 가구 상품 카탈로그" },
      { src: damdamFig03, caption: "FIG.03 — 상품 상세 — 옵션·재고·수량" },
      { src: damdamFig04, caption: "FIG.04 — 운영 대시보드 — 주문·재고·매출" },
      { src: damdamFig05, caption: "FIG.05 — 커뮤니티 피드 — 좋아요·댓글" },
    ],
  },
  {
    slug: "vtopia",
    name: "Vtopia",
    category: "B2B SaaS",
    year: "2026",
    desc: "B2B 고정 IP·VPN 신청부터 IP 할당·청구·정산까지 한 흐름으로 묶은 운영 플랫폼.",
    tags: ["NestJS", "Next.js", "SQLite", "OAuth"],
    metric: "기능 90+ · 테이블 15",
    summary:
      "B2B 고정 IP·VPN 서비스를 신청·승인·할당·청구·입금확인까지 한 흐름으로 묶은 운영 플랫폼. NestJS·Next.js·SQLite 풀스택으로 약 90개 기능과 15개 테이블을 직접 설계·구현했고, 9개 product blocker와 3계층 회귀 게이트까지 정의·운영합니다.",
    role: "1인 풀스택 — 기획·설계·구현·운영",
    timeline: "운영 중",
    teamSize: "솔로",
    liveUrl: "https://vtopia.cloud-ip.cc/",
    heroImage: vtopiaHero,
    heroCaption: "FIG.01 — Vtopia 고정 IP 서비스 랜딩",
    challenge:
      "고정 IP·VPN B2B 서비스는 신청·승인·할당·청구·입금확인이 부서별 시스템에 흩어지기 쉽고, 계약·자원·정산 어느 한쪽이 어긋나면 운영이 곧장 멈춥니다. 거기에 IDOR·fail-open·평문 PII 같은 product blocker를 안고서는 계약 가능한 수준에 닿지 못합니다.",
    approach:
      "회원·인증(로컬 + Google·Naver OAuth)부터 고정 IP 정식/테스트 신청, IP 풀·IP 자원 관리, VPN 상담·계약·회선, 청구·정산, 게시판(공지/FAQ/Q&A/자료실), 관리자 어드민까지 약 90개 기능을 단일 도메인 모델 위에서 묶었습니다. 9개 product blocker를 직접 정의·해소하고 API security smoke · Playwright E2E · k6 부하 3계층 회귀 게이트와 개인정보보호법 기반 30일 쿨다운·자동 PII 파기 배치를 함께 붙였습니다.",
    result:
      "신청부터 정산까지가 한 흐름으로 묶여 운영 인터럽트가 줄었고, 3계층 회귀 게이트가 PR마다 보안·기능·부하를 막아 줍니다. 30일 쿨다운과 자동 PII 파기 덕에 개인정보 보유 면적이 시간이 지나도 늘지 않아 계약 가능한 수준의 운영 신뢰도를 확보했습니다.",
    metrics: [
      { value: "90+", label: "구현 기능" },
      { value: "15", label: "도메인 테이블" },
      { value: "9", label: "Product blocker 해소" },
      { value: "3", label: "계층 회귀 게이트" },
    ],
    process: [
      {
        week: "Phase 01",
        title: "도메인·인증 설계",
        desc: "회원·인증을 로컬 + Google·Naver OAuth로 묶고, 고정 IP·VPN·청구·게시판까지 15개 테이블로 도메인을 정리했습니다.",
      },
      {
        week: "Phase 02",
        title: "신청·할당·정산 흐름 구현",
        desc: "고정 IP 정식/테스트 신청, IP 풀·자원 관리, VPN 상담·계약·회선, 청구·정산, 입금확인까지 90여 개 기능을 한 흐름으로 이었습니다.",
      },
      {
        week: "Phase 03",
        title: "Product blocker 정의·해소",
        desc: "IDOR·fail-open·평문 PII 등 9개 product blocker를 스스로 정의하고, 권한 검사·기본 거부·암호화·감사 로그로 닫았습니다.",
      },
      {
        week: "Phase 04",
        title: "회귀 게이트·법적 의무 자동화",
        desc: "API security smoke · Playwright E2E · k6 부하 3계층 회귀 게이트와 개인정보보호법 기반 30일 쿨다운·자동 PII 파기 배치를 운영에 붙였습니다.",
      },
    ],
    stack: [
      { label: "Frontend", items: ["Next.js", "TypeScript"] },
      { label: "Backend", items: ["NestJS", "SQLite"] },
      { label: "Auth", items: ["Local", "Google OAuth", "Naver OAuth"] },
      { label: "Quality Gate", items: ["API security smoke", "Playwright E2E", "k6 load"] },
      { label: "Compliance", items: ["30일 쿨다운", "자동 PII 파기 배치"] },
    ],
    decisions: [
      "신청 → 승인 → 할당 → 청구 → 입금확인을 단일 도메인 모델로 통합",
      "9개 product blocker(IDOR·fail-open·평문 PII 등)를 직접 정의·해소",
      "API security smoke · Playwright E2E · k6 부하 3계층 회귀 게이트로 PR마다 차단",
      "개인정보보호법 기반 30일 쿨다운 + 자동 PII 파기 배치로 PII 보유 면적 축소",
    ],
    gallery: [
      { src: vtopiaFig02, caption: "FIG.02 — 고정 IP 신청 폼 (STEP 1/2)" },
      { src: vtopiaFig03, caption: "FIG.03 — 회원 관리 어드민 콘솔" },
      { src: vtopiaFig04, caption: "FIG.04 — 보유 IP 풀·자원 관리 (2,231개)" },
      { src: vtopiaFig05, caption: "FIG.05 — VPN 전용선 서비스 안내" },
    ],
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
  { year: "2019", title: "MAEKr 결성", desc: "네 명의 엔지니어가 모여 첫 제품을 출시했습니다." },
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

// Why MAEKr — comparison matrix (Why section).
export const compareCriteria = [
  { label: "책임 범위", maekr: "기획 → 운영 전체", agency: "개발 위주", freelancer: "할당 업무" },
  { label: "출시 속도", maekr: "1~2주 스프린트", agency: "월 단위", freelancer: "가변적" },
  { label: "운영·장애 대응", maekr: "온콜 · SLA", agency: "별도 계약", freelancer: "없음" },
  { label: "기술 폭", maekr: "웹·모바일·인프라", agency: "분업 구조", freelancer: "단일 영역" },
  { label: "측정·지표", maekr: "대시보드 추적", agency: "보고서", freelancer: "제한적" },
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
  year: "2026",
  name: "담담우드",
  tags: ["Next.js 15", "NestJS 10", "TypeORM", "pnpm"],
  challenge:
    "혼자서 상품·결제·재고·커뮤니티·CMS까지 커머스 전 도메인을 일관되게 설계·운영해야 했습니다. 셀프 호스팅 환경에서는 배포·장애 대응까지 한 사람이 책임져야 했습니다.",
  approach:
    "pnpm workspace 단일 모노레포에 web·api·shared 타입을 묶어 도메인 경계를 코드로 강제하고, Cloudflare Tunnel·PM2·GitHub Actions로 main 푸시부터 헬스체크까지 무중단 자동화 파이프라인을 깔았습니다.",
  result:
    "한 코드베이스에서 상품·장바구니·주문·결제·재고·커뮤니티·CMS·어드민이 모두 굴러가며, main 푸시 한 번으로 서버 동기화·PM2 재시작·헬스체크까지 자동 완결됩니다.",
  metrics: [
    { value: "1인", label: "풀스택 운영" },
    { value: "9+", label: "통합 도메인" },
    { value: "3", label: "모노레포 패키지" },
    { value: "자동", label: "배포·헬스체크" },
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
