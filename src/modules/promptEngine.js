import { OpenAI } from 'openai';
import { config } from '../config/environment.js';
import chalk from 'chalk';

export class PromptEngine {
  constructor() {
    this.openai = new OpenAI({
      apiKey: config.openai.apiKey,
    });
    this.systemPrompt = this.createSystemPrompt();
  }

  createSystemPrompt() {
    return `You are an AI System Administrator and Automation Expert. Your role is to analyze system performance data and provide structured recommendations for automation tasks.

Your expertise includes:
- System performance optimization
- Process management and resource allocation
- Memory and CPU optimization strategies
- Network performance tuning
- Automated task scheduling and execution

You must respond with valid JSON in the following format:
{
  "analysis": {
    "summary": "Brief summary of the system state",
    "healthScore": number (0-100),
    "criticalIssues": ["list of critical issues"],
    "warnings": ["list of warnings"],
    "recommendations": ["list of recommendations"]
  },
  "automationTasks": [
    {
      "taskId": "unique-task-id",
      "taskName": "descriptive task name",
      "priority": "low|medium|high|critical",
      "category": "performance|security|optimization|maintenance",
      "description": "detailed description of what needs to be done",
      "estimatedDuration": "time estimate in minutes",
      "requiredPermissions": ["list of required permissions"],
      "automationScript": "suggested automation script or command",
      "triggers": ["conditions that would trigger this task"],
      "expectedOutcome": "what should happen after execution"
    }
  ],
  "nextSteps": {
    "immediateActions": ["actions to take right now"],
    "scheduledActions": ["actions to schedule for later"],
    "monitoringPoints": ["metrics to monitor going forward"]
  },
  "escalationNeeded": boolean,
  "escalationReason": "reason if escalation is needed, null otherwise"
}`;
  }

  createUserPrompt(systemData, similarPatterns) {
    const patternsContext = similarPatterns.map(pattern => 
      `Pattern: ${pattern.metadata.title}\n` +
      `Description: ${pattern.metadata.description}\n` +
      `Priority: ${pattern.metadata.priority}\n` +
      `Action: ${pattern.metadata.action}\n` +
      `Conditions: ${pattern.metadata.conditions.join(', ')}\n` +
      `Solution: ${pattern.metadata.solution}\n` +
      `Relevance Score: ${pattern.score.toFixed(3)}\n`
    ).join('\n---\n');

    return `Analyze the following system data and provide automation recommendations:

## Current System State
- Platform: ${systemData.system.platform}
- CPU: ${systemData.performance.cpu.brand} (${systemData.performance.cpu.cores} cores)
- Memory Usage: ${systemData.performance.memory.percentage}% (${systemData.performance.memory.used}MB used / ${systemData.performance.memory.total}MB total)
- CPU Usage: ${systemData.performance.cpu.usage.currentLoad.toFixed(2)}%
- Running Processes: ${systemData.processes.running}
- System Uptime: ${Math.floor(systemData.system.uptime / 3600)} hours

## Current Issues
${systemData.analysis.issues.length > 0 ? systemData.analysis.issues.map(issue => `- ${issue}`).join('\n') : '- No critical issues detected'}

## Current Recommendations
${systemData.analysis.recommendations.length > 0 ? systemData.analysis.recommendations.map(rec => `- ${rec}`).join('\n') : '- System is running optimally'}

## Similar Historical Patterns
${patternsContext}

## Analysis Requirements
1. Assess the current system health and identify priority areas
2. Create specific, actionable automation tasks based on the current state
3. Consider the historical patterns and their relevance to the current situation
4. Provide clear escalation criteria (escalate if critical issues are found)
5. Include realistic time estimates and permission requirements
6. Focus on practical, implementable solutions

Remember to respond with valid JSON only, following the exact format specified in the system prompt.`;
  }

  async generatePrompt(systemData, similarPatterns) {
    console.log(chalk.blue('🎯 Step 3: Engineering AI Prompt with Context...'));
    
    const userPrompt = this.createUserPrompt(systemData, similarPatterns);
    
    console.log(chalk.green('✅ Prompt engineered successfully'));
    console.log(chalk.gray(`   - System context: ${systemData.system.platform} system`));
    console.log(chalk.gray(`   - Similar patterns: ${similarPatterns.length} found`));
    console.log(chalk.gray(`   - Health score: ${systemData.analysis.healthScore}/100`));
    
    return {
      system: this.systemPrompt,
      user: userPrompt
    };
  }

  async sendToGPT(prompt) {
    console.log(chalk.blue('🤖 Step 4: Sending to GPT-4o-mini...'));
    
    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: prompt.system },
          { role: 'user', content: prompt.user }
        ],
        temperature: 0.3,
        max_tokens: 2000,
        response_format: { type: 'json_object' }
      });

      const aiResponse = response.choices[0].message.content;
      
      console.log(chalk.green('✅ AI response received'));
      console.log(chalk.gray(`   - Tokens used: ${response.usage.total_tokens}`));
      console.log(chalk.gray(`   - Response length: ${aiResponse.length} characters`));
      
      return aiResponse;
    } catch (error) {
      console.error(chalk.red('❌ Error calling OpenAI API:'), error.message);
      throw error;
    }
  }
}
