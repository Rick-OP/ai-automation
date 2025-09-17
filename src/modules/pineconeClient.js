import { Pinecone } from '@pinecone-database/pinecone';
import { config } from '../config/environment.js';
import chalk from 'chalk';

export class PineconeClient {
  constructor() {
    this.pc = null;
    this.index = null;
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;

    console.log(chalk.blue('🌲 Step 2: Initializing Pinecone Vector Database...'));
    
    try {
      this.pc = new Pinecone({
        apiKey: config.pinecone.apiKey,
      });

      const indexList = await this.pc.listIndexes();
      const indexExists = indexList.indexes?.some(idx => idx.name === config.pinecone.indexName);

      if (!indexExists) {
        console.log(chalk.yellow(`   Creating new index: ${config.pinecone.indexName}`));
        await this.pc.createIndex({
          name: config.pinecone.indexName,
          dimension: 1536,
          metric: 'cosine',
          spec: {
            serverless: {
              cloud: 'aws',
              region: 'us-east-1'
            }
          }
        });
        
        console.log(chalk.yellow('   Waiting for index to be ready...'));
        await new Promise(resolve => setTimeout(resolve, 10000));
      }

      this.index = this.pc.index(config.pinecone.indexName);
      this.initialized = true;

      console.log(chalk.green(`✅ Pinecone initialized - Index: ${config.pinecone.indexName}`));
      
      await this.seedExampleData();
    } catch (error) {
      console.error(chalk.red('❌ Error initializing Pinecone:'), error.message);
      throw error;
    }
  }

  async seedExampleData() {
    console.log(chalk.blue('📚 Seeding example automation patterns...'));
    
    const examplePatterns = [
      {
        id: 'pattern-001',
        values: Array(1536).fill(0).map(() => Math.random()),
        metadata: {
          title: 'High Memory Usage Alert',
          description: 'System memory usage exceeds 80% threshold',
          category: 'performance',
          priority: 'high',
          action: 'optimize_memory',
          conditions: ['memory_usage > 80', 'cpu_usage > 70'],
          solution: 'Close unnecessary applications and clear memory cache'
        }
      },
      {
        id: 'pattern-002',
        values: Array(1536).fill(0).map(() => Math.random()),
        metadata: {
          title: 'CPU Overload Detection',
          description: 'CPU usage consistently above 90% for extended periods',
          category: 'performance',
          priority: 'critical',
          action: 'cpu_optimization',
          conditions: ['cpu_usage > 90', 'duration > 300'],
          solution: 'Identify and terminate resource-intensive processes'
        }
      },
      {
        id: 'pattern-003',
        values: Array(1536).fill(0).map(() => Math.random()),
        metadata: {
          title: 'Process Count Optimization',
          description: 'Too many running processes affecting system performance',
          category: 'optimization',
          priority: 'medium',
          action: 'process_cleanup',
          conditions: ['process_count > 200', 'memory_usage > 60'],
          solution: 'Review and terminate unnecessary background processes'
        }
      },
      {
        id: 'pattern-004',
        values: Array(1536).fill(0).map(() => Math.random()),
        metadata: {
          title: 'Disk Space Warning',
          description: 'Low disk space detected on system drive',
          category: 'storage',
          priority: 'high',
          action: 'disk_cleanup',
          conditions: ['disk_free < 10GB', 'disk_usage > 85'],
          solution: 'Clean temporary files and uninstall unused programs'
        }
      },
      {
        id: 'pattern-005',
        values: Array(1536).fill(0).map(() => Math.random()),
        metadata: {
          title: 'Network Performance Issue',
          description: 'Network interface showing performance degradation',
          category: 'network',
          priority: 'medium',
          action: 'network_optimization',
          conditions: ['network_speed < expected', 'packet_loss > 1'],
          solution: 'Check network drivers and reset network adapter'
        }
      }
    ];

    try {
      await this.index.upsert(examplePatterns);
      console.log(chalk.green(`✅ Seeded ${examplePatterns.length} example patterns`));
    } catch (error) {
      console.error(chalk.yellow('⚠️  Warning: Could not seed example data:'), error.message);
    }
  }

  async querySimilarPatterns(queryVector, topK = 3) {
    if (!this.initialized) {
      throw new Error('Pinecone client not initialized');
    }

    console.log(chalk.blue('🔍 Querying similar automation patterns...'));

    try {
      const queryResponse = await this.index.query({
        vector: queryVector,
        topK: topK,
        includeMetadata: true,
        includeValues: false
      });

      const results = queryResponse.matches.map(match => ({
        id: match.id,
        score: match.score,
        metadata: match.metadata
      }));

      console.log(chalk.green(`✅ Found ${results.length} similar patterns`));
      results.forEach((result, index) => {
        console.log(chalk.gray(`   ${index + 1}. ${result.metadata.title} (Score: ${result.score.toFixed(3)})`));
      });

      return results;
    } catch (error) {
      console.error(chalk.red('❌ Error querying Pinecone:'), error.message);
      throw error;
    }
  }

  async upsertPattern(id, vector, metadata) {
    if (!this.initialized) {
      throw new Error('Pinecone client not initialized');
    }

    try {
      await this.index.upsert([{
        id: id,
        values: vector,
        metadata: metadata
      }]);
    } catch (error) {
      console.error(chalk.red('❌ Error upserting pattern:'), error.message);
      throw error;
    }
  }

  generateSystemVector(systemData) {
    const features = [];
    
    features.push(systemData.analysis.healthScore / 100);
    features.push(systemData.analysis.issues.length / 10);
    features.push(parseFloat(systemData.performance.memory.percentage) / 100);
    features.push(systemData.performance.cpu.usage.currentLoad / 100);
    features.push(systemData.processes.running / 500);
    features.push(systemData.analysis.recommendations.length / 5);
    
    const priorityWeights = { low: 0.2, medium: 0.5, high: 0.8, critical: 1.0 };
    features.push(priorityWeights[systemData.analysis.priority] || 0.2);
    
    while (features.length < 1536) {
      features.push(Math.random() * 0.1);
    }
    
    return features.slice(0, 1536);
  }
}
