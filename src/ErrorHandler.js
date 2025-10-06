/**
 * ErrorHandler.js
 * 에러 발생 시 사용자 친화적인 메시지를 출력하고 프로세스를 관리하는 모듈
 */

import chalk from 'chalk';

export class ErrorHandler {
  /**
   * 에러를 처리하고 사용자에게 친화적인 메시지를 표시합니다.
   * @param {Error} error 발생한 에러
   * @param {boolean} shouldExit 프로세스를 종료할지 여부
   */
  static handle(error, shouldExit = false) {
    console.error(chalk.red('\n❌ 오류가 발생했습니다:\n'));
    
    // 에러 타입별 분류 처리
    if (error.message.includes('API 키')) {
      this.handleApiKeyError();
    } else if (error.message.includes('API 호출') || error.message.includes('네트워크')) {
      this.handleNetworkError(error);
    } else if (error.message.includes('생성 중')) {
      this.handleGenerationError(error);
    } else if (error.message.includes('주제')) {
      this.handleInputError(error);
    } else {
      this.handleGenericError(error);
    }
    
    console.log(chalk.yellow('\n💡 문제가 지속되면 다음을 확인하세요:'));
    console.log(chalk.gray('   1. .env 파일에 올바른 GEMINI_API_KEY가 설정되어 있는지'));
    console.log(chalk.gray('   2. 인터넷 연결 상태가 정상인지'));
    console.log(chalk.gray('   3. API 키가 유효하고 사용 가능한 상태인지\n'));
    
    if (shouldExit) {
      process.exit(1);
    }
  }

  /**
   * API 키 관련 에러 처리
   */
  static handleApiKeyError() {
    console.error(chalk.red('📛 API 키 오류'));
    console.log(chalk.yellow('\n.env 파일을 확인해주세요:'));
    console.log(chalk.gray('   1. 프로젝트 루트에 .env 파일이 있는지 확인'));
    console.log(chalk.gray('   2. GEMINI_API_KEY=your_actual_key 형식으로 작성'));
    console.log(chalk.gray('   3. API 키는 https://aistudio.google.com/app/apikey 에서 발급 가능'));
  }

  /**
   * 네트워크 관련 에러 처리
   * @param {Error} error 에러 객체
   */
  static handleNetworkError(error) {
    console.error(chalk.red('🌐 네트워크 오류'));
    console.log(chalk.yellow('\n네트워크 연결을 확인해주세요:'));
    console.log(chalk.gray(`   상세 메시지: ${error.message}`));
    console.log(chalk.gray('   1. 인터넷 연결이 안정적인지 확인'));
    console.log(chalk.gray('   2. 방화벽이나 프록시 설정 확인'));
    console.log(chalk.gray('   3. Google API 서비스 상태 확인'));
  }

  /**
   * 콘텐츠 생성 관련 에러 처리
   * @param {Error} error 에러 객체
   */
  static handleGenerationError(error) {
    console.error(chalk.red('⚙️  콘텐츠 생성 오류'));
    console.log(chalk.yellow('\n콘텐츠 생성 중 문제가 발생했습니다:'));
    console.log(chalk.gray(`   상세 메시지: ${error.message}`));
    console.log(chalk.gray('   다시 시도하거나, 다른 주제로 시도해보세요.'));
  }

  /**
   * 입력 관련 에러 처리
   * @param {Error} error 에러 객체
   */
  static handleInputError(error) {
    console.error(chalk.red('✏️  입력 오류'));
    console.log(chalk.yellow('\n입력값을 확인해주세요:'));
    console.log(chalk.gray(`   상세 메시지: ${error.message}`));
    console.log(chalk.gray('   유효한 블로그 주제나 제목을 입력해주세요.'));
  }

  /**
   * 일반적인 에러 처리
   * @param {Error} error 에러 객체
   */
  static handleGenericError(error) {
    console.error(chalk.red('⚠️  예상치 못한 오류'));
    console.log(chalk.yellow('\n오류 상세 정보:'));
    console.log(chalk.gray(`   ${error.message}`));
    
    if (error.stack && process.env.DEBUG === 'true') {
      console.log(chalk.gray('\n스택 트레이스:'));
      console.log(chalk.gray(error.stack));
    }
  }

  /**
   * 경고 메시지를 표시합니다.
   * @param {string} message 경고 메시지
   */
  static warn(message) {
    console.warn(chalk.yellow(`⚠️  경고: ${message}`));
  }

  /**
   * 성능 관련 경고를 표시합니다.
   * @param {number} duration 소요 시간 (초)
   */
  static warnPerformance(duration) {
    if (duration > 15) {
      console.warn(chalk.yellow(`\n⚠️  응답 시간이 ${duration}초로 예상보다 길었습니다.`));
      console.log(chalk.gray('   네트워크 상태나 API 상태를 확인해보세요.\n'));
    }
  }

  /**
   * 검증 실패 경고를 표시합니다.
   */
  static warnValidation() {
    console.warn(chalk.yellow('\n⚠️  생성된 전략이 최소 요구사항을 충족하지 못할 수 있습니다.'));
    console.log(chalk.gray('   결과를 확인하시고, 필요시 다시 시도해주세요.\n'));
  }
}

export default ErrorHandler;

