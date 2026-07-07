# 소상상점 (Sosangsangjeom)

> 소상공인 사장님들이 이웃 가게와 협업(소상팩)을 만들고, 상점을 홍보하며, 실시간으로 소통할 수 있는 **소상공인 협업 플랫폼** 웹 클라이언트입니다.

---

## 프로젝트 소개

**소상상점**은 혼자 하기 어려운 행사, 홍보, 신제품 개발을 이웃 가게 사장님과 함께 진행할 수 있도록 돕는 서비스입니다.  
사장님은 **소상팩**(협업 제안 글)을 작성·참여하고, 지도에서 주변 상점을 탐색하며, 채팅으로 협업을 논의할 수 있습니다.

| 항목 | 내용 |
|------|------|
| 서비스 유형 | B2B 소상공인 협업 플랫폼 |
| 플랫폼 | 반응형 웹 (모바일 우선) |
| 역할 | 프론트엔드 클라이언트 |

---

## 주요 기능

### 협업 (소상팩)
- 협업 유형별 생성: 동네팩, 신제품팩, 기념일팩
- 다단계 협업 생성 플로우 (방식 선택 → 상세 정보 → 약관 동의)
- 협업 목록·상세 조회, 참여 신청
- 협업 상태 관리 (대기 → 모집중 → 진행중 → 완료)

### 상점 & 지도
- 상점 프로필, 리뷰, 추천 상품 탭
- 지도 기반 주변 상점 탐색
- 키워드 검색, 최근 검색어, 인기 검색어

### 인증 & 회원
- 소셜 로그인 (카카오, 구글, 네이버)
- 사장님 회원가입 (사업자 정보, 상점 정보 단계별 입력)
- 마이페이지 (프로필 수정, 설정)

### 커뮤니케이션
- 실시간 채팅 (협업 참여자 간 대화)
- 알림

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS, Framer Motion |
| State | Zustand |
| Validation | Zod |
| HTTP | Axios |
| UI Docs | Storybook 8 |
| Deploy | Docker (standalone), Vercel |

---

## 프로젝트 구조

Feature-Sliced Design(FSD) 기반으로 도메인별 모듈을 분리했습니다.

```
src/
├── app/              # Next.js App Router 페이지 & 레이아웃
├── entities/         # 도메인 엔티티 (auth, store, collaboration, chat, ...)
├── views/            # 페이지 단위 뷰 컴포넌트
├── widgets/          # 복합 UI 위젯 (navbar, header, banner, ...)
├── shared/           # 공통 UI, API, 유틸, 타입
└── stories/          # Storybook 스토리
```

### 주요 페이지

| 경로 | 설명 |
|------|------|
| `/home` | 홈 (배너, 협업 갤러리, 카테고리) |
| `/collaborations` | 협업 목록 |
| `/collaborations/new` | 협업 생성 |
| `/collaborations/[id]` | 협업 상세 |
| `/map` | 지도 & 상점 탐색 |
| `/store/[storeId]` | 상점 상세 |
| `/chat` | 채팅 목록 |
| `/mypage` | 마이페이지 |
| `/login`, `/signup` | 로그인 & 회원가입 |

---

## 시스템 구조

```mermaid
flowchart TB
    subgraph Client["클라이언트 (브라우저)"]
        Onboard["온보딩 /onboarding"]
        Home["홈 /home"]
        Collab["협업 /collaborations"]
        Map["지도 /map"]
        Store["상점 /store"]
        Chat["채팅 /chat"]
        MyPage["마이페이지 /mypage"]
        Auth["인증 /login · /signup"]
    end

    subgraph Frontend["Next.js Client (FSD)"]
        App["app/ · views/ · widgets/"]
        Entity["entities/*/api"]
        State["Zustand Store<br/>(auth · signup · collaboration)"]
        Shared["shared/api (Axios)"]
    end

    subgraph NextServer["Next.js Server"]
        MW["Middleware<br/>(온보딩 리다이렉트)"]
        OnboardAPI["API Route<br/>/api/onboarding"]
    end

    subgraph External["외부 서비스"]
        Backend["Backend REST API"]
        OAuth["OAuth<br/>Kakao · Google · Naver"]
        DB[("PostgreSQL<br/>(Backend)")]
        Upload["이미지 저장소<br/>/uploads/images"]
    end

    Onboard --> MW
    MW --> Home
    Home --> App
    Collab --> App
    Map --> App
    Store --> App
    Chat --> App
    MyPage --> App
    Auth --> OAuth

    App --> Entity
    App --> State
    Entity --> Shared
    OAuth --> Shared
    OnboardAPI --> MW

    Shared -->|"JWT + /auth/refresh"| Backend
    Backend --> DB
    Backend --> Upload
```

### 데이터 흐름 (요청 경로)

| 단계 | 계층 | 역할 |
|------|------|------|
| 1 | `app/` · `views/` | 페이지 렌더링, 사용자 인터랙션 |
| 2 | `entities/*/model` | Zustand로 폼·세션 상태 관리 |
| 3 | `entities/*/api` | REST API 호출 함수 정의 |
| 4 | `shared/api` | Axios 인스턴스, JWT 자동 첨부·갱신 |
| 5 | Backend API | 비즈니스 로직, DB CRUD, 파일 업로드 |

### 데이터 모델 (핵심 테이블)

> 백엔드 Prisma 스키마 기반. 클라이언트 `entities/*/types.ts`에서 타입으로 정의합니다.

| 테이블 | 설명 |
|--------|------|
| `users` | 사장님 계정 (소셜 OAuth, 역할, 가입 상태) |
| `stores` | 상점 (주소·좌표, 운영정보, 카테고리) |
| `agreements` | 소상팩/협업 요청 (제목, 기간, 진행 상태) |
| `agreements_participant` | 협업 참여 신청 (질문 답변, 수락/대기) |
| `agreements_review` | 협업 리뷰 (별점, 후기, 이미지) |
| `info_agreements_type` | 협업 유형 (동네팩, 신제품팩, 기념일팩) |
| `info_agreements_category` | 협업 세부 카테고리 |
| `chat_rooms` | 협업 연결 채팅방 (개인/그룹) |
| `chat_messages` | 채팅 메시지 (텍스트·이미지) |
| `posts` | 공지·게시물 |
| `notifications` | 알림 (협업·채팅·시스템) |

---

## 시작하기

### 사전 요구사항

- Node.js 20+
- npm

### 설치 & 실행

```bash
# 의존성 설치
npm install --legacy-peer-deps

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 환경 변수

`env/.env.example`을 참고해 `env/.env.production`(또는 로컬용 `.env.local`) 파일을 생성하세요.

```bash
cp env/.env.example env/.env.production
```

| 변수 | 설명 |
|------|------|
| `NEXT_PUBLIC_API_ENDPOINT` | 백엔드 API 주소 |
| `NEXT_PUBLIC_REDIRECT_URI` | OAuth 리다이렉트 URI |
| `NEXT_PUBLIC_KAKAO_WEB_CLIENT_ID` | 카카오 OAuth Client ID |
| `NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID` | 구글 OAuth Client ID |
| `NEXT_PUBLIC_NAVER_WEB_CLIENT_ID` | 네이버 OAuth Client ID |

> API 서버 및 OAuth 키는 별도 백엔드/인프라 설정이 필요합니다.

### 스크립트

```bash
npm run dev          # 개발 서버
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버
npm run lint         # ESLint
npm run storybook    # Storybook (포트 6006)
```

### Docker

```bash
docker build -t sosangsangjeom-client .
docker run -p 80:80 sosangsangjeom-client
```

---

## UI 컴포넌트 (Storybook)

공통 UI 컴포넌트는 Storybook으로 문서화·시각 테스트합니다.

```bash
npm run storybook
```

Button, Input, Chip, CollaborationCard, ChatRoom 등 50+ 컴포넌트 스토리 포함

---

## 아키텍처 하이라이트

- **App Router + Client Components**: 페이지별 `"use client"` 전략으로 인터랙션 분리
- **Zustand 스토어**: 협업 생성, 회원가입 등 다단계 폼 상태 관리
- **Axios 인터셉터**: JWT 토큰 자동 갱신 (`/auth/refresh`)
- **SVG as React Component**: `@svgr/webpack`으로 아이콘 컴포넌트화
- **Standalone Output**: Docker 배포용 Next.js standalone 빌드

---

## 라이선스

이 프로젝트는 포트폴리오 목적으로 공개됩니다.  
원본 서비스: [소상상점](https://github.com/sosangsangjeom-official/sosangsangjeom-client)
