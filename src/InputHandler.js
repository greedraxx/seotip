/**
 * InputHandler.js
 * 콘솔로부터 사용자 입력을 처리하는 모듈
 */

import readline from 'readline';
import chalk from 'chalk';

export class InputHandler {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  /**
   * 사용자로부터 블로그 주제를 입력받습니다.
   * @returns {Promise<string>} 입력된 블로그 주제
   */
  async getBlogTopic() {
    return new Promise((resolve) => {
      console.log(chalk.cyan('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
      console.log(chalk.bold.cyan('  SEO 맞춤형 블로그 콘텐츠 전략 생성기'));
      console.log(chalk.cyan('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
      
      this.rl.question(chalk.yellow('> 블로그 주제 또는 제목을 입력하세요: '), (answer) => {
        const trimmedAnswer = answer.trim();
        
        if (!trimmedAnswer) {
          console.log(chalk.red('\n⚠️  주제를 입력해주세요.\n'));
          this.rl.close();
          resolve('');
        } else {
          console.log(chalk.green('\n✓ 주제 입력 완료: ') + chalk.white(trimmedAnswer));
          console.log(chalk.gray('\n분석 중... 최대 15초 정도 소요될 수 있습니다.\n'));
          resolve(trimmedAnswer);
        }
      });
    });
  }

  /**
   * 사용자에게 계속 진행 여부를 묻습니다.
   * @returns {Promise<boolean>} 계속 진행 여부
   */
  async askContinue() {
    return new Promise((resolve) => {
      this.rl.question(chalk.yellow('\n다른 주제로 분석을 계속하시겠습니까? (y/n): '), (answer) => {
        resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
      });
    });
  }

  /**
   * readline 인터페이스를 종료합니다.
   */
  close() {
    this.rl.close();
  }

  /**
   * 진행 상태를 표시합니다.
   * @param {string} message 표시할 메시지
   */
  showProgress(message) {
    console.log(chalk.blue('⏳ ' + message));
  }

  /**
   * 성공 메시지를 표시합니다.
   * @param {string} message 표시할 메시지
   */
  showSuccess(message) {
    console.log(chalk.green('✓ ' + message));
  }

  /**
   * 결과를 포맷팅하여 출력합니다.
   * @param {string} content Markdown 형식의 콘텐츠
   */
  displayResult(content) {
    console.log(chalk.cyan('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
    console.log(chalk.bold.cyan('  SEO 전략 분석 결과'));
    console.log(chalk.cyan('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
    
    // Markdown 형식 그대로 출력
    console.log(content);
    
    console.log(chalk.cyan('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
  }
}

export default InputHandler;

