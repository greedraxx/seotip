# SEO 맞춤형 블로그 콘텐츠 전략 생성기

> Google Gemini API 기반의 최신 SEO 전략 자동 생성 콘솔 애플리케이션

블로그 주제나 제목만 입력하면, Google의 최신 E-E-A-T 알고리즘과 SGE(Search Generative Experience)를 고려한 맞춤형 SEO 전략을 제공합니다.

## 🎯 주요 기능

- ✅ **E-E-A-T 기반 최적화**: Experience, Expertise, Authoritativeness, Trustworthiness 기준 충족 전략
- ✅ **LLM 콘텐츠 최적화**: 검색 의도 분석 및 자연어 최적화 기법
- ✅ **실행 가능한 팁**: 즉시 적용 가능한 구체적인 행동 지침 제공
- ✅ **Google Search Grounding**: 최신 웹 정보 기반의 정확한 전략 생성
- ✅ **빠른 응답**: 15초 이내 결과 출력 (대부분 5~10초)

## 📋 요구사항

- **Node.js**: 18.0.0 이상
- **Google Gemini API Key**: [Google AI Studio](https://aistudio.google.com/app/apikey)에서 무료 발급 가능

## 🚀 설치 방법

### 1. 저장소 클론 또는 다운로드

```bash
cd /Users/draxxmac/Desktop/workspace/seotip
```

### 2. 의존성 패키지 설치

```bash
npm install
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 API 키를 설정합니다:

```bash
# .env 파일 생성
cp env.example .env
```

`.env` 파일을 열고 실제 API 키를 입력:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

**API 키 발급 방법:**
1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Create API Key" 클릭하여 키 생성
4. 생성된 키를 복사하여 `.env` 파일에 붙여넣기

## 💻 사용 방법

### 기본 실행

```bash
npm start
```

또는

```bash
node index.js
```

### 사용 예시

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  SEO 맞춤형 블로그 콘텐츠 전략 생성기
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> 블로그 주제 또는 제목을 입력하세요: 2026년 전기차 배터리 기술 동향

✓ 주제 입력 완료: 2026년 전기차 배터리 기술 동향

분석 중... 최대 15초 정도 소요될 수 있습니다.

⏳ Gemini API를 통해 SEO 전략을 생성하고 있습니다...
✓ SEO 전략 생성 완료 (소요 시간: 8.42초)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  SEO 전략 분석 결과
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# SEO 맞춤형 콘텐츠 전략

## 1. Google SEO 전략 (E-E-A-T 최적화)
...
```

### 여러 주제 분석

프로그램 실행 후 한 주제를 분석하면, 계속 진행 여부를 묻습니다:

```
다른 주제로 분석을 계속하시겠습니까? (y/n): y
```

`y`를 입력하면 새로운 주제를 입력할 수 있습니다.

## 📂 프로젝트 구조

```
seotip/
├── index.js                 # 메인 애플리케이션 파일
├── src/
│   ├── InputHandler.js      # 콘솔 입력 처리 모듈
│   ├── SeoStrategyGenerator.js  # Gemini API 연동 및 전략 생성 모듈
│   └── ErrorHandler.js      # 에러 처리 모듈
├── package.json             # 프로젝트 설정 및 의존성
├── .env                     # 환경 변수 (API 키)
├── env.example              # 환경 변수 예시 파일
├── .gitignore              # Git 제외 파일 목록
└── README.md               # 사용 가이드 (이 파일)
```

## 🔧 기술 스택

- **Node.js**: 런타임 환경
- **Google Generative AI SDK**: Gemini 2.5 Flash API 연동
- **dotenv**: 환경 변수 관리
- **chalk**: 콘솔 출력 색상 및 포맷팅
- **readline**: 대화형 콘솔 인터페이스

## 📊 출력 형식

생성되는 SEO 전략은 다음 3가지 핵심 섹션을 포함합니다:

### 1. Google SEO 전략 (E-E-A-T 최적화)
- 경험(Experience) 강화 방법
- 전문성(Expertise) 확립 전략
- 권위성(Authoritativeness) 구축 방안
- 신뢰성(Trustworthiness) 향상 팁
- 사용자 경험(UX) 최적화 (Core Web Vitals, 모바일 최적화)

### 2. LLM 기반 콘텐츠 최적화
- 검색 의도 분석
- 자연어 최적화 기법
- Long-tail 키워드 추천 (자연어 질문 형태)
- 구조화된 콘텐츠 구성 가이드

### 3. 실행 가능한 팁 (Actionable Steps)
- 최소 5개 이상의 구체적인 행동 지침
- 즉시 적용 가능한 실질적인 조언
- 입력된 주제에 특화된 맞춤형 팁

## 🐛 문제 해결

### API 키 오류

```
❌ 오류가 발생했습니다:
📛 API 키 오류
```

**해결 방법:**
1. `.env` 파일이 프로젝트 루트에 있는지 확인
2. `GEMINI_API_KEY=실제_API_키` 형식으로 작성되었는지 확인
3. API 키에 불필요한 공백이나 따옴표가 없는지 확인

### 네트워크 오류

```
❌ 오류가 발생했습니다:
🌐 네트워크 오류
```

**해결 방법:**
1. 인터넷 연결 상태 확인
2. 방화벽 또는 프록시 설정 확인
3. Google API 서비스 상태 확인

### 응답 시간 초과

```
⚠️  응답 시간이 20초로 예상보다 길었습니다.
```

**해결 방법:**
1. 네트워크 속도 확인
2. 더 간단한 주제로 재시도
3. 시간대를 변경하여 재시도 (API 부하가 적은 시간)

## 🎯 사용 팁

1. **구체적인 주제 입력**: "블로그 글쓰기" 보다는 "2026년 전기차 배터리 기술 동향" 처럼 구체적으로 입력
2. **최신 트렌드 활용**: 연도나 "최신", "트렌드" 등의 키워드 포함
3. **결과 저장**: 생성된 전략을 복사하여 별도 파일로 저장
4. **반복 실행**: 여러 관련 주제로 전략을 생성하여 비교 분석

## 📝 라이선스

MIT License

## 🤝 기여

이슈나 개선 제안은 환영합니다!

## 📞 문의

문제가 발생하거나 질문이 있으시면 이슈를 등록해주세요.

---

**Made with ❤️ for better SEO content**

