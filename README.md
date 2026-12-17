# 페이지 사이 — 나의 독서 기록

React로 만든 독서 기록입니다. Supabase Auth로 로그인하고, 사용자의 책 기록을 원격 데이터베이스에서 등록·조회·수정·삭제합니다.

## 기술 스택

- React 18, Vite, React Router
- Supabase Auth 및 Postgres (Row Level Security)
- Lucide React 아이콘, 반응형 순수 CSS

## 실행
- Powershell :  `npm.cmd run dev`
- [`http://localhost:5173/`](http://localhost:5173/)

## 시작하기

```bash
npm install
Copy-Item .env.example .env
```

`.env`에 Supabase 프로젝트 URL과 anon key를 입력합니다. 이 값들은 프런트엔드에서 쓰는 공개 anon key이며, 데이터 접근은 반드시 Supabase의 RLS 정책으로 제한합니다. `service_role` 키를 브라우저나 저장소에 넣지 않는다.

```env
VITE_SUPABASE_URL=https://부여받은ID.supabase.co
VITE_SUPABASE_ANON_KEY=부여받은Key
```

### Supabase 가입 및 설정

Supabase Dashboard → SQL Editor에서 [`supabase/schema.sql`](supabase/schema.sql)을 실행한 뒤, Authentication 설정에서 이메일 가입을 허용합니다. 이메일 확인을 켠 경우 가입 확인 메일을 승인한 후 로그인합니다.

`이메일 가입 허용 → Authentication을 열고 Sign In / Providers 메뉴에서 Allow new users to sign up 켜기
VITE_SUPABASE_ANON_KEY 확인 → Project Settings → API Keys`

```bash
npm run dev
npm run build
npm run preview
```

Supabase 환경변수가 없으면 로그인 및 개인 서재 설정 안내를 보여주며, 데모 모드에서 임의의 로컬 데이터가 원격 데이터인 것처럼 저장되지 않습니다.

## 라우트

| 경로 | 화면 |
| --- | --- |
| `/` | 소개 및 시작 화면 |
| `/login` | 로그인·회원가입 |
| `/books` | 내 서재, 필터·검색·삭제 |
| `/books/new` | 새 책 기록 |
| `/books/:id` | 책 상세 |
| `/books/:id/edit` | 기록 수정 |
| `/profile` | 계정 프로필 |
| 그 외 | Not Found |

## 구조와 데이터 흐름

- `pages/` 라우트 화면, `components/` 공통 UI, `hooks/` 원격 조회·변경 흐름, `context/` 전역 인증 세션, `lib/` Supabase 클라이언트를 분리했습니다.
- `AuthProvider`가 세션을 전역으로 제공하고 `ProtectedRoute`가 서재와 프로필을 보호합니다. 페이지는 폼 값·필터·삭제 확인 같은 화면별 상태를 소유합니다.
- `useBooks()`가 Supabase 요청과 목록 갱신을 담당합니다. `loading`, `error`, `empty`, `success` 상태는 `StatePanel`로 일관되게 표시됩니다.
- `BookForm`은 controlled input, 필수 제목 검사, 오류 안내, 제출 중 버튼 비활성화를 제공합니다.
- `useMemo`로 상태별 집계와 검색 결과를 메모이제이션해 검색어가 바뀔 때 목록 가공을 다시 계산하고, 책 데이터가 바뀔 때만 집계를 갱신합니다.
- `useCallback`으로 `refresh` 등 데이터 요청 핸들러를 고정해 effect 의존성과 목록 새로고침 흐름을 예측하기 쉽게 유지합니다.

## 보너스 과제 구현

- 전역 상태: Context에서 Supabase 로그인 세션과 사용자를 관리합니다.
- 성능 최적화: `useMemo`로 목록 필터 결과와 서재 통계를 메모이제이션합니다.
- 인증: Supabase 이메일 가입·로그인, 로그아웃, 보호 라우트를 포함합니다.

## 보안과 배포

`.env`는 `.gitignore`에 포함되어 있습니다. 배포 플랫폼(Vercel/Netlify)에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 환경변수로 등록하고, Supabase Auth의 허용 URL에도 배포 주소를 추가해야 로그인 리다이렉트가 동작합니다. API 키를 포함한 환경 파일은 커밋에서 제외.

## 실행화면

- `메인화면_다크모드`
<img width="1710" height="1342" alt="main_dark" src="img/main_dark.png" />

- `run`
<img width="888" height="146" alt="2start" src="img/2start.png" />

- `회원가입`
<img width="1052" height="1309" alt="3sign" src="img/3sign.png" />

- `회원가입 관리자 메일`
<img width="1528" height="756" alt="3sign_email" src="img/3sign_email.png" />

- `로그인 메일형식 에러`
<img width="1716" height="1346" alt="4error" src="img/4error.png" />

- `나의서재`
<img width="1733" height="1344" alt="5login" src="img/5login.png" />

- `기록 추가`
<img width="1717" height="1332" alt="6add" src="img/6add.png" />

- `DB저장 리스트`
<img width="2560" height="1221" alt="supa_list" src="img/supa_list.png" />

- `모바일`
<img width="582" height="1343" alt="mobile" src="img/mobile.png" />
