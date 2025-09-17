import chalk from 'chalk';

export class AIProcessor {
  constructor() {
    this.parsedResponse = null;
  }

  async parseAIResponse(aiResponse) {
    console.log(chalk.blue('📋 Step 5: Parsing AI Output...'));
    
    try {
      this.parsedResponse = JSON.parse(aiResponse);
      
      console.log(chalk.green('✅ AI response parsed successfully'));
      console.log(chalk.gray(`   - Analysis summary: ${this.parsedResponse.analysis.summary}`));
      console.log(chalk.gray(`   - Health score: ${this.parsedResponse.analysis.healthScore}/100`));
      console.log(chalk.gray(`   - Automation tasks: ${this.parsedResponse.automationTasks.length}`));
      console.log(chalk.gray(`   - Escalation needed: ${this.parsedResponse.escalationNeeded ? 'YES' : 'NO'}`));
      
      return this.parsedResponse;
    } catch (error) {
      console.error(chalk.red('❌ Error parsing AI response:'), error.message);
      throw new Error(`Failed to parse AI response: ${error.message}`);
    }
  }

  validateResponseStructure(response) {
    const requiredFields = [
      'analysis',
      'automationTasks',
      'nextSteps',
      'escalationNeeded'
    ];

    const missingFields = requiredFields.filter(field => !response.hasOwnProperty(field));
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    if (!Array.isArray(response.automationTasks)) {
      throw new Error('automationTasks must be an array');
    }

    if (typeof response.escalationNeeded !== 'boolean') {
      throw new Error('escalationNeeded must be a boolean');
    }

    return true;
  }

  displayAnalysis() {
    if (!this.parsedResponse) {
      throw new Error('No parsed response available');
    }

    console.log(chalk.blue('\n📊 AI ANALYSIS RESULTS'));
    console.log(chalk.cyan('=' * 50));
    
    const { analysis, automationTasks, nextSteps } = this.parsedResponse;
    
    console.log(chalk.yellow('\n🔍 SYSTEM ANALYSIS:'));
    console.log(chalk.white(`   Summary: ${analysis.summary}`));
    console.log(chalk.white(`   Health Score: ${analysis.healthScore}/100`));
    
    if (analysis.criticalIssues && analysis.criticalIssues.length > 0) {
      console.log(chalk.red('\n🚨 CRITICAL ISSUES:'));
      analysis.criticalIssues.forEach((issue, index) => {
        console.log(chalk.red(`   ${index + 1}. ${issue}`));
      });
    }
    
    if (analysis.warnings && analysis.warnings.length > 0) {
      console.log(chalk.yellow('\n⚠️  WARNINGS:'));
      analysis.warnings.forEach((warning, index) => {
        console.log(chalk.yellow(`   ${index + 1}. ${warning}`));
      });
    }
    
    if (analysis.recommendations && analysis.recommendations.length > 0) {
      console.log(chalk.green('\n💡 RECOMMENDATIONS:'));
      analysis.recommendations.forEach((rec, index) => {
        console.log(chalk.green(`   ${index + 1}. ${rec}`));
      });
    }
    
    console.log(chalk.blue('\n🤖 AUTOMATION TASKS:'));
    automationTasks.forEach((task, index) => {
      const priorityColor = {
        low: chalk.green,
        medium: chalk.yellow,
        high: chalk.red,
        critical: chalk.magenta
      }[task.priority] || chalk.white;
      
      console.log(priorityColor(`\n   Task ${index + 1}: ${task.taskName} [${task.priority.toUpperCase()}]`));
      console.log(chalk.gray(`   Category: ${task.category}`));
      console.log(chalk.gray(`   Duration: ${task.estimatedDuration}`));
      console.log(chalk.white(`   Description: ${task.description}`));
      
      if (task.automationScript) {
        console.log(chalk.cyan(`   Script: ${task.automationScript}`));
      }
      
      if (task.expectedOutcome) {
        console.log(chalk.green(`   Expected: ${task.expectedOutcome}`));
      }
    });
    
    console.log(chalk.blue('\n🎯 NEXT STEPS:'));
    if (nextSteps.immediateActions && nextSteps.immediateActions.length > 0) {
      console.log(chalk.red('\n   IMMEDIATE ACTIONS:'));
      nextSteps.immediateActions.forEach((action, index) => {
        console.log(chalk.red(`   ${index + 1}. ${action}`));
      });
    }
    
    if (nextSteps.scheduledActions && nextSteps.scheduledActions.length > 0) {
      console.log(chalk.yellow('\n   SCHEDULED ACTIONS:'));
      nextSteps.scheduledActions.forEach((action, index) => {
        console.log(chalk.yellow(`   ${index + 1}. ${action}`));
      });
    }
    
    if (nextSteps.monitoringPoints && nextSteps.monitoringPoints.length > 0) {
      console.log(chalk.blue('\n   MONITORING POINTS:'));
      nextSteps.monitoringPoints.forEach((point, index) => {
        console.log(chalk.blue(`   ${index + 1}. ${point}`));
      });
    }
  }

  getHighPriorityTasks() {
    if (!this.parsedResponse) return [];
    
    return this.parsedResponse.automationTasks.filter(
      task => task.priority === 'high' || task.priority === 'critical'
    );
  }

  getCriticalTasks() {
    if (!this.parsedResponse) return [];
    
    return this.parsedResponse.automationTasks.filter(
      task => task.priority === 'critical'
    );
  }

  shouldEscalate() {
    if (!this.parsedResponse) return false;
    
    return this.parsedResponse.escalationNeeded || 
           this.getCriticalTasks().length > 0 ||
           this.parsedResponse.analysis.healthScore < 30;
  }

  getEscalationReason() {
    if (!this.shouldEscalate()) return null;
    
    const reasons = [];
    
    if (this.parsedResponse.escalationNeeded) {
      reasons.push(this.parsedResponse.escalationReason || 'AI flagged for escalation');
    }
    
    if (this.getCriticalTasks().length > 0) {
      reasons.push(`${this.getCriticalTasks().length} critical tasks identified`);
    }
    
    if (this.parsedResponse.analysis.healthScore < 30) {
      reasons.push(`System health score critically low: ${this.parsedResponse.analysis.healthScore}/100`);
    }
    
    return reasons.join('; ');
  }

  getParsedResponse() {
    return this.parsedResponse;
  }
}
