#!/usr/bin/env node

/**
 * SEO 맞춤형 블로그 콘텐츠 전략 콘솔 애플리케이션
 * 
 * Google Gemini API를 활용하여 블로그 주제에 대한
 * E-E-A-T 기반의 맞춤형 SEO 전략을 제공합니다.
 * 
 * @version 1.0.0
 * @author SEO Custom Content Strategist Team
 */

import dotenv from 'dotenv';
import { InputHandler } from './src/InputHandler.js';
import { SeoStrategyGenerator } from './src/SeoStrategyGenerator.js';
import { ErrorHandler } from './src/ErrorHandler.js';

// 환경 변수 로드
dotenv.config();

/**
 * 메인 애플리케이션 클래스
 */
class SeoContentStrategist {
  constructor() {
    this.inputHandler = new InputHandler();
    this.strategyGenerator = null;
  }

  /**
   * 애플리케이션을 초기화합니다.
   */
  initialize() {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey || apiKey === 'your_api_key_here') {
        throw new Error('API 키가 설정되지 않았습니다. .env 파일을 확인해주세요.');
      }
      
      this.strategyGenerator = new SeoStrategyGenerator(apiKey);
      this.strategyGenerator.initializeModel();
      
    } catch (error) {
      ErrorHandler.handle(error, true);
    }
  }

  /**
   * SEO 전략 생성 프로세스를 실행합니다.
   * @param {string} topic 블로그 주제
   */
  async processStrategy(topic) {
    const startTime = Date.now();
    
    try {
      this.inputHandler.showProgress('Gemini API를 통해 SEO 전략을 생성하고 있습니다...');
      
      // SEO 전략 생성
      const strategy = await this.strategyGenerator.generateStrategy(topic);
      
      // 소요 시간 계산
      const duration = ((Date.now() - startTime) / 1000).toFixed(2);
      
      // 전략 검증
      const isValid = this.strategyGenerator.validateStrategy(strategy);
      
      if (!isValid) {
        ErrorHandler.warnValidation();
      }
      
      // 성능 경고
      ErrorHandler.warnPerformance(parseFloat(duration));
      
      // 결과 출력
      this.inputHandler.showSuccess(`SEO 전략 생성 완료 (소요 시간: ${duration}초)`);
      this.inputHandler.displayResult(strategy);
      
      return true;
    } catch (error) {
      ErrorHandler.handle(error, false);
      return false;
    }
  }

  /**
   * 애플리케이션의 메인 루프를 실행합니다.
   */
  async run() {
    try {
      this.initialize();
      
      let continueRunning = true;
      
      while (continueRunning) {
        // 사용자로부터 주제 입력
        const topic = await this.inputHandler.getBlogTopic();
        
        if (!topic) {
          break;
        }
        
        // SEO 전략 생성 및 출력
        const success = await this.processStrategy(topic);
        
        if (success) {
          // 계속 진행 여부 확인
          continueRunning = await this.inputHandler.askContinue();
          
          if (continueRunning) {
            console.log('\n');
          }
        } else {
          // 오류 발생 시 재시도 여부 확인
          continueRunning = await this.inputHandler.askContinue();
        }
      }
      
      // 종료 메시지
      console.log('\n');
      this.inputHandler.showSuccess('SEO 콘텐츠 전략 생성기를 종료합니다. 좋은 콘텐츠 작성하세요! 👋');
      console.log('\n');
      
    } catch (error) {
      ErrorHandler.handle(error, true);
    } finally {
      this.inputHandler.close();
    }
  }
}

// 애플리케이션 실행
const app = new SeoContentStrategist();
app.run().catch((error) => {
  ErrorHandler.handle(error, true);
});

