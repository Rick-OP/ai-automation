import chalk from 'chalk';
import { validateConfig } from './config/environment.js';
import { SystemExtractor } from './modules/systemExtractor.js';
import { PineconeClient } from './modules/pineconeClient.js';
import { PromptEngine } from './modules/promptEngine.js';
import { AIProcessor } from './modules/aiProcessor.js';
import { DecisionEngine } from './modules/decisionEngine.js';

class AIAutomationWorkflow {
  constructor() {
    this.systemExtractor = new SystemExtractor();
    this.pineconeClient = new PineconeClient();
    this.promptEngine = new PromptEngine();
    this.aiProcessor = new AIProcessor();
    this.decisionEngine = new DecisionEngine();
    this.startTime = null;
  }

  async run() {
    this.startTime = new Date();
    
    console.log(chalk.cyan('🚀 AI-POWERED AUTOMATION WORKFLOW'));
    console.log(chalk.cyan('=' * 50));
    console.log(chalk.gray(`Started at: ${this.startTime.toLocaleString()}`));
    console.log(chalk.gray('Demonstrating PC task automation with AI decision making\n'));

    try {
      await this.initializeEnvironment();
      const systemData = await this.extractSystemData();
      await this.setupVectorDatabase();
      const similarPatterns = await this.querySimilarPatterns(systemData);
      const prompt = await this.engineerPrompt(systemData, similarPatterns);
      const aiResponse = await this.getAIResponse(prompt);
      const parsedResponse = await this.parseAIOutput(aiResponse);
      const decisions = await this.makeDecisions(parsedResponse);
      await this.displayResults(decisions);
      await this.finalizeWorkflow();

    } catch (error) {
      console.error(chalk.red('\n❌ WORKFLOW FAILED:'), error.message);
      console.error(chalk.gray('Stack trace:'), error.stack);
      process.exit(1);
    }
  }

  async initializeEnvironment() {
    console.log(chalk.blue('🔧 Initializing Environment...'));
    
    try {
      validateConfig();
      console.log(chalk.green('✅ Environment validation passed'));
      console.log(chalk.gray('   - OpenAI API key configured'));
      console.log(chalk.gray('   - Pinecone API key configured'));
    } catch (error) {
      throw new Error(`Environment setup failed: ${error.message}`);
    }
  }

  async extractSystemData() {
    const systemData = await this.systemExtractor.extractSystemInformation();
    const analyzedData = this.systemExtractor.analyzeSystemHealth();
    return analyzedData;
  }

  async setupVectorDatabase() {
    await this.pineconeClient.initialize();
  }

  async querySimilarPatterns(systemData) {
    console.log(chalk.blue('🔍 Querying similar patterns from vector database...'));
    
    const systemVector = this.pineconeClient.generateSystemVector(systemData);
    const similarPatterns = await this.pineconeClient.querySimilarPatterns(systemVector, 3);
    
    return similarPatterns;
  }

  async engineerPrompt(systemData, similarPatterns) {
    const prompt = await this.promptEngine.generatePrompt(systemData, similarPatterns);
    return prompt;
  }

  async getAIResponse(prompt) {
    const aiResponse = await this.promptEngine.sendToGPT(prompt);
    return aiResponse;
  }

  async parseAIOutput(aiResponse) {
    const parsedResponse = await this.aiProcessor.parseAIResponse(aiResponse);
    this.aiProcessor.validateResponseStructure(parsedResponse);
    return parsedResponse;
  }

  async makeDecisions(parsedResponse) {
    const decisions = await this.decisionEngine.makeDecisions(this.aiProcessor);
    return decisions;
  }

  async displayResults(decisions) {
    console.log(chalk.blue('\n📊 DISPLAYING COMPLETE WORKFLOW RESULTS'));
    console.log(chalk.cyan('=' * 60));

    this.aiProcessor.displayAnalysis();
    this.decisionEngine.displayDecisionSummary(decisions);

    const actionLog = this.decisionEngine.getActionLog();
    if (actionLog.length > 0) {
      console.log(chalk.blue('\n📝 ACTION LOG:'));
      console.log(chalk.cyan('=' * 30));
      actionLog.forEach((log, index) => {
        console.log(chalk.gray(`${index + 1}. [${log.timestamp}] ${log.type}: ${log.action}`));
      });
    }
  }

  async finalizeWorkflow() {
    const endTime = new Date();
    const duration = Math.round((endTime - this.startTime) / 1000);

    console.log(chalk.green('\n🎉 WORKFLOW COMPLETED SUCCESSFULLY!'));
    console.log(chalk.cyan('=' * 50));
    console.log(chalk.gray(`Started: ${this.startTime.toLocaleString()}`));
    console.log(chalk.gray(`Finished: ${endTime.toLocaleString()}`));
    console.log(chalk.gray(`Duration: ${duration} seconds`));
    
    console.log(chalk.blue('\n📈 WORKFLOW SUMMARY:'));
    console.log(chalk.green('   ✅ System data extracted and analyzed'));
    console.log(chalk.green('   ✅ Vector database queried for similar patterns'));
    console.log(chalk.green('   ✅ AI prompt engineered with context'));
    console.log(chalk.green('   ✅ GPT-4o-mini provided structured recommendations'));
    console.log(chalk.green('   ✅ AI output parsed and validated'));
    console.log(chalk.green('   ✅ Decision engine processed recommendations'));
    console.log(chalk.green('   ✅ Automation tasks and escalation logic executed'));

    const hasEscalation = this.aiProcessor.shouldEscalate();
    if (hasEscalation) {
      console.log(chalk.red('\n🚨 ESCALATION STATUS: ACTIVE'));
      console.log(chalk.red(`   Reason: ${this.aiProcessor.getEscalationReason()}`));
    } else {
      console.log(chalk.green('\n✅ ESCALATION STATUS: NONE REQUIRED'));
    }

    console.log(chalk.blue('\n🔮 NEXT STEPS:'));
    console.log(chalk.white('   1. Review the automation tasks generated by AI'));
    console.log(chalk.white('   2. Implement high-priority tasks immediately'));
    console.log(chalk.white('   3. Schedule medium/low priority tasks'));
    console.log(chalk.white('   4. Set up monitoring for identified metrics'));
    console.log(chalk.white('   5. Run workflow periodically for continuous optimization'));

    console.log(chalk.gray('\n💡 This demonstrates a complete AI-powered automation pipeline'));
    console.log(chalk.gray('   that can be extended for real-world system administration tasks.'));
  }
}

async function main() {
  const workflow = new AIAutomationWorkflow();
  await workflow.run();
}

main().catch(error => {
  console.error(chalk.red('Fatal error:'), error);
  process.exit(1);
});
