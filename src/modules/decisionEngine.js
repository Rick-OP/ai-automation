import chalk from 'chalk';

export class DecisionEngine {
  constructor() {
    this.actionLog = [];
    this.escalationThreshold = {
      healthScore: 30,
      criticalTasks: 1,
      highPriorityTasks: 3
    };
  }

  async makeDecisions(aiProcessor) {
    console.log(chalk.blue('🧠 Step 6: AI Decision Making & Logic Processing...'));
    
    const response = aiProcessor.getParsedResponse();
    if (!response) {
      throw new Error('No AI response available for decision making');
    }

    const decisions = {
      immediateActions: [],
      scheduledActions: [],
      escalationActions: [],
      monitoringActions: []
    };

    this.analyzeSystemHealth(response, decisions);
    this.analyzeTasks(response, decisions);
    this.analyzeEscalation(response, decisions);
    this.analyzeMonitoring(response, decisions);

    console.log(chalk.green('✅ Decision making completed'));
    console.log(chalk.gray(`   - Immediate actions: ${decisions.immediateActions.length}`));
    console.log(chalk.gray(`   - Scheduled actions: ${decisions.scheduledActions.length}`));
    console.log(chalk.gray(`   - Escalation actions: ${decisions.escalationActions.length}`));
    console.log(chalk.gray(`   - Monitoring actions: ${decisions.monitoringActions.length}`));

    return decisions;
  }

  analyzeSystemHealth(response, decisions) {
    const healthScore = response.analysis.healthScore;
    
    if (healthScore < this.escalationThreshold.healthScore) {
      decisions.immediateActions.push({
        type: 'system_health_critical',
        action: 'Initiate emergency system optimization',
        priority: 'critical',
        estimatedTime: '5 minutes',
        description: `System health score ${healthScore}/100 requires immediate attention`
      });
    } else if (healthScore < 50) {
      decisions.immediateActions.push({
        type: 'system_health_warning',
        action: 'Schedule system optimization',
        priority: 'high',
        estimatedTime: '15 minutes',
        description: `System health score ${healthScore}/100 needs optimization`
      });
    }

    if (response.analysis.criticalIssues && response.analysis.criticalIssues.length > 0) {
      response.analysis.criticalIssues.forEach(issue => {
        decisions.immediateActions.push({
          type: 'critical_issue',
          action: `Address: ${issue}`,
          priority: 'critical',
          estimatedTime: '10 minutes',
          description: `Critical system issue identified: ${issue}`
        });
      });
    }
  }

  analyzeTasks(response, decisions) {
    const tasks = response.automationTasks || [];
    
    tasks.forEach(task => {
      const action = {
        type: 'automation_task',
        taskId: task.taskId,
        action: task.taskName,
        priority: task.priority,
        category: task.category,
        estimatedTime: task.estimatedDuration,
        description: task.description,
        script: task.automationScript,
        expectedOutcome: task.expectedOutcome
      };

      if (task.priority === 'critical') {
        decisions.immediateActions.push(action);
      } else if (task.priority === 'high') {
        decisions.immediateActions.push(action);
      } else if (task.priority === 'medium') {
        decisions.scheduledActions.push({
          ...action,
          scheduledFor: this.calculateScheduleTime(task.estimatedDuration)
        });
      } else {
        decisions.scheduledActions.push({
          ...action,
          scheduledFor: this.calculateScheduleTime(task.estimatedDuration, true)
        });
      }
    });
  }

  analyzeEscalation(response, decisions) {
    if (response.escalationNeeded || this.shouldEscalate(response)) {
      const escalationAction = {
        type: 'escalation',
        action: '⚠ ESCALATION NEEDED!',
        priority: 'critical',
        estimatedTime: 'immediate',
        description: this.getEscalationReason(response),
        escalationLevel: this.determineEscalationLevel(response)
      };

      decisions.escalationActions.push(escalationAction);
      this.logEscalation(escalationAction);
    }
  }

  analyzeMonitoring(response, decisions) {
    if (response.nextSteps && response.nextSteps.monitoringPoints) {
      response.nextSteps.monitoringPoints.forEach(point => {
        decisions.monitoringActions.push({
          type: 'monitoring',
          action: `Monitor: ${point}`,
          priority: 'medium',
          estimatedTime: 'continuous',
          description: `Set up monitoring for: ${point}`,
          frequency: 'every 5 minutes'
        });
      });
    }

    if (response.analysis.healthScore < 70) {
      decisions.monitoringActions.push({
        type: 'enhanced_monitoring',
        action: 'Enhanced system monitoring',
        priority: 'high',
        estimatedTime: 'continuous',
        description: 'System health below 70%, enabling enhanced monitoring',
        frequency: 'every 1 minute'
      });
    }
  }

  shouldEscalate(response) {
    const criticalTasks = (response.automationTasks || []).filter(
      task => task.priority === 'critical'
    ).length;

    const highPriorityTasks = (response.automationTasks || []).filter(
      task => task.priority === 'high'
    ).length;

    return criticalTasks >= this.escalationThreshold.criticalTasks ||
           highPriorityTasks >= this.escalationThreshold.highPriorityTasks ||
           response.analysis.healthScore < this.escalationThreshold.healthScore;
  }

  getEscalationReason(response) {
    const reasons = [];
    
    if (response.escalationNeeded && response.escalationReason) {
      reasons.push(response.escalationReason);
    }
    
    const criticalTasks = (response.automationTasks || []).filter(
      task => task.priority === 'critical'
    ).length;
    
    if (criticalTasks > 0) {
      reasons.push(`${criticalTasks} critical automation tasks identified`);
    }
    
    if (response.analysis.healthScore < this.escalationThreshold.healthScore) {
      reasons.push(`System health critically low: ${response.analysis.healthScore}/100`);
    }
    
    return reasons.join('; ') || 'System requires immediate attention';
  }

  determineEscalationLevel(response) {
    const criticalTasks = (response.automationTasks || []).filter(
      task => task.priority === 'critical'
    ).length;

    if (criticalTasks > 2 || response.analysis.healthScore < 20) {
      return 'LEVEL_3_CRITICAL';
    } else if (criticalTasks > 0 || response.analysis.healthScore < 30) {
      return 'LEVEL_2_HIGH';
    } else {
      return 'LEVEL_1_MEDIUM';
    }
  }

  calculateScheduleTime(estimatedDuration, isLowPriority = false) {
    const now = new Date();
    const baseDelay = isLowPriority ? 60 : 30;
    
    if (estimatedDuration.includes('minute')) {
      const minutes = parseInt(estimatedDuration) || 5;
      return new Date(now.getTime() + (minutes + baseDelay) * 60000);
    } else if (estimatedDuration.includes('hour')) {
      const hours = parseInt(estimatedDuration) || 1;
      return new Date(now.getTime() + (hours * 60 + baseDelay) * 60000);
    } else {
      return new Date(now.getTime() + baseDelay * 60000);
    }
  }

  logEscalation(escalationAction) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      type: 'ESCALATION',
      level: escalationAction.escalationLevel,
      reason: escalationAction.description,
      action: escalationAction.action
    };

    this.actionLog.push(logEntry);
    
    console.log(chalk.red('\n🚨 ESCALATION TRIGGERED!'));
    console.log(chalk.red(`   Level: ${escalationAction.escalationLevel}`));
    console.log(chalk.red(`   Reason: ${escalationAction.description}`));
    console.log(chalk.red(`   Action: ${escalationAction.action}`));
  }

  displayDecisionSummary(decisions) {
    console.log(chalk.blue('\n🎯 DECISION ENGINE SUMMARY'));
    console.log(chalk.cyan('=' * 50));

    if (decisions.immediateActions.length > 0) {
      console.log(chalk.red('\n⚡ IMMEDIATE ACTIONS:'));
      decisions.immediateActions.forEach((action, index) => {
        console.log(chalk.red(`   ${index + 1}. ${action.action} [${action.priority}]`));
        console.log(chalk.gray(`      Time: ${action.estimatedTime}`));
        console.log(chalk.gray(`      Description: ${action.description}`));
      });
    }

    if (decisions.scheduledActions.length > 0) {
      console.log(chalk.yellow('\n📅 SCHEDULED ACTIONS:'));
      decisions.scheduledActions.forEach((action, index) => {
        console.log(chalk.yellow(`   ${index + 1}. ${action.action} [${action.priority}]`));
        console.log(chalk.gray(`      Scheduled: ${action.scheduledFor.toLocaleString()}`));
        console.log(chalk.gray(`      Time: ${action.estimatedTime}`));
      });
    }

    if (decisions.escalationActions.length > 0) {
      console.log(chalk.magenta('\n🚨 ESCALATION ACTIONS:'));
      decisions.escalationActions.forEach((action, index) => {
        console.log(chalk.magenta(`   ${index + 1}. ${action.action} [${action.escalationLevel}]`));
        console.log(chalk.gray(`      Reason: ${action.description}`));
      });
    }

    if (decisions.monitoringActions.length > 0) {
      console.log(chalk.blue('\n👁️  MONITORING ACTIONS:'));
      decisions.monitoringActions.forEach((action, index) => {
        console.log(chalk.blue(`   ${index + 1}. ${action.action} [${action.frequency}]`));
        console.log(chalk.gray(`      Priority: ${action.priority}`));
      });
    }
  }

  getActionLog() {
    return this.actionLog;
  }
}
