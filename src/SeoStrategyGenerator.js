/**
 * SeoStrategyGenerator.js
 * Google Gemini API를 활용하여 SEO 전략을 생성하는 모듈
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

export class SeoStrategyGenerator {
  constructor(apiKey) {
    if (!apiKey) {
      throw new Error('API 키가 제공되지 않았습니다. .env 파일의 GEMINI_API_KEY를 확인해주세요.');
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = null;
  }

  /**
   * Gemini 모델을 초기화합니다.
   */
  initializeModel() {
    // System Instruction 설정
    const systemInstruction = `당신은 세계적인 SEO 전략가입니다. 
Google의 최신 E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) 및 SGE (Search Generative Experience) 알고리즘, 
그리고 LLM이 선호하는 자연어 최적화에 맞춰 사용자 주제에 대한 구체적이고 실행 가능한 전략을 제공하세요. 또한 실행하는 방법도 예시와함께 자세히 제공하세요.

출력 형식은 반드시 다음 구조의 Markdown 형식을 따르세요:

# SEO 맞춤형 콘텐츠 전략

## 1. Google SEO 전략 (E-E-A-T 최적화)
- **경험(Experience) 강화**: 구체적인 방법 제시
- **전문성(Expertise) 확립**: 실행 가능한 팁
- **권위성(Authoritativeness) 구축**: 구체적인 전략
- **신뢰성(Trustworthiness) 향상**: 실질적인 조언
- **사용자 경험(UX) 최적화**: Core Web Vitals 및 모바일 최적화 팁

## 2. LLM 기반 콘텐츠 최적화
- **검색 의도 분석**: 사용자가 무엇을 찾고 있는지 파악
- **자연어 최적화**: SGE에 최적화된 콘텐츠 구성법
- **Long-tail 키워드**: 자연어 질문 형태의 키워드 5개 이상 제안
- **구조화된 콘텐츠**: 명확한 섹션 구성 가이드

## 3. 실행 가능한 팁 (Actionable Steps)
1. [구체적인 행동 지침 1]
2. [구체적인 행동 지침 2]
3. [구체적인 행동 지침 3]
4. [구체적인 행동 지침 4]
5. [구체적인 행동 지침 5]
... (최소 5개 이상)

## 4. 실행 방법 
- [실행 방법 1]
- [실행 방법 2]
- [실행 방법 3]
- [실행 방법 4]
- [실행 방법 5]
... (최소 5개 이상)

## 5. 예시  

모든 내용은 최신 웹 검색 결과를 기반으로 하며, 입력된 주제와 명확히 연결되어야 합니다.
일반적인 조언이 아닌, 해당 주제에 특화된 구체적인 전략을 제공하세요.`;

    // gemini-2.5-flash 모델 사용
    this.model = this.genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemInstruction,
      tools: [
        {
          googleSearch: {} // Google Search Grounding 활성화
        }
      ]
    });
  }

  /**
   * 주어진 블로그 주제에 대한 SEO 전략을 생성합니다.
   * @param {string} topic 블로그 주제
   * @returns {Promise<string>} 생성된 SEO 전략 (Markdown 형식)
   */
  async generateStrategy(topic) {
    if (!this.model) {
      this.initializeModel();
    }

    const prompt = `블로그 주제: "${topic}"

위 주제에 대한 맞춤형 SEO 전략을 제공해 주세요.

다음 사항을 반드시 포함하세요:
1. 최신 Google SEO 알고리즘 (E-E-A-T, SGE) 기반 전략
2. LLM 콘텐츠 최적화 기법
3. 해당 주제에 특화된 구체적이고 실행 가능한 팁

모든 전략은 2025년 10월 기준 최신 정보를 바탕으로 해주세요.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      if (!text || text.trim() === '') {
        throw new Error('API로부터 빈 응답을 받았습니다.');
      }
      
      return text;
    } catch (error) {
      // 에러를 상위로 전파
      throw new Error(`SEO 전략 생성 중 오류 발생: ${error.message}`);
    }
  }

  /**
   * 생성된 전략이 요구사항을 충족하는지 검증합니다.
   * @param {string} strategy 생성된 전략
   * @returns {boolean} 검증 결과
   */
  validateStrategy(strategy) {
    // 최소 요구사항 검증
    const requiredSections = [
      'Google SEO', 
      'LLM', 
      '실행 가능한 팁',
      'E-E-A-T'
    ];
    
    const hasRequiredSections = requiredSections.some(section => 
      strategy.includes(section)
    );
    
    // 최소 길이 검증 (너무 짧으면 불충분한 전략)
    const hasMinimumLength = strategy.length > 500;
    
    return hasRequiredSections && hasMinimumLength;
  }
}

export default SeoStrategyGenerator;

