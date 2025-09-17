import si from 'systeminformation';
import chalk from 'chalk';

export class SystemExtractor {
  constructor() {
    this.extractedData = {};
  }

  async extractSystemInformation() {
    console.log(chalk.blue('🔍 Step 1: Extracting PC System Data...'));
    
    try {
      const [
        cpuInfo,
        memoryInfo,
        diskInfo,
        networkInfo,
        processes,
        systemInfo,
        osInfo
      ] = await Promise.all([
        si.cpu(),
        si.mem(),
        si.diskLayout(),
        si.networkInterfaces(),
        si.processes(),
        si.system(),
        si.osInfo()
      ]);

      this.extractedData = {
        timestamp: new Date().toISOString(),
        system: {
          platform: osInfo.platform,
          arch: osInfo.arch,
          hostname: osInfo.hostname,
          uptime: systemInfo.uptime,
          manufacturer: systemInfo.manufacturer,
          model: systemInfo.model
        },
        performance: {
          cpu: {
            manufacturer: cpuInfo.manufacturer,
            brand: cpuInfo.brand,
            cores: cpuInfo.cores,
            physicalCores: cpuInfo.physicalCores,
            usage: await si.currentLoad()
          },
          memory: {
            total: memoryInfo.total,
            free: memoryInfo.free,
            used: memoryInfo.used,
            percentage: (memoryInfo.used / memoryInfo.total * 100).toFixed(2)
          },
          disk: diskInfo.map(disk => ({
            device: disk.device,
            type: disk.type,
            size: disk.size,
            interfaceType: disk.interfaceType
          })),
          network: networkInfo.filter(net => !net.internal).map(net => ({
            interface: net.iface,
            type: net.type,
            speed: net.speed,
            ip4: net.ip4
          }))
        },
        processes: {
          total: processes.all,
          running: processes.running,
          blocked: processes.blocked,
          sleeping: processes.sleeping,
          topProcesses: processes.list
            .sort((a, b) => b.cpu - a.cpu)
            .slice(0, 10)
            .map(p => ({
              name: p.name,
              pid: p.pid,
              cpu: p.cpu,
              memory: p.mem,
              command: p.command
            }))
        }
      };

      console.log(chalk.green('✅ System data extraction completed'));
      console.log(chalk.gray(`   - Platform: ${this.extractedData.system.platform}`));
      console.log(chalk.gray(`   - CPU: ${this.extractedData.performance.cpu.brand}`));
      console.log(chalk.gray(`   - Memory Usage: ${this.extractedData.performance.memory.percentage}%`));
      console.log(chalk.gray(`   - Running Processes: ${this.extractedData.processes.running}`));
      
      return this.extractedData;
    } catch (error) {
      console.error(chalk.red('❌ Error extracting system information:'), error.message);
      throw error;
    }
  }

  analyzeSystemHealth() {
    console.log(chalk.blue('📊 Analyzing System Health...'));
    
    const analysis = {
      healthScore: 100,
      issues: [],
      recommendations: [],
      priority: 'low'
    };

    const memoryUsage = parseFloat(this.extractedData.performance.memory.percentage);
    const cpuUsage = this.extractedData.performance.cpu.usage.currentLoad;

    if (memoryUsage > 80) {
      analysis.healthScore -= 20;
      analysis.issues.push(`High memory usage: ${memoryUsage}%`);
      analysis.recommendations.push('Consider closing unnecessary applications');
      analysis.priority = 'high';
    }

    if (cpuUsage > 80) {
      analysis.healthScore -= 15;
      analysis.issues.push(`High CPU usage: ${cpuUsage.toFixed(2)}%`);
      analysis.recommendations.push('Check for resource-intensive processes');
      analysis.priority = analysis.priority === 'high' ? 'critical' : 'medium';
    }

    if (this.extractedData.processes.running > 200) {
      analysis.healthScore -= 10;
      analysis.issues.push(`High process count: ${this.extractedData.processes.running}`);
      analysis.recommendations.push('Review running processes for optimization');
    }

    analysis.healthScore = Math.max(0, analysis.healthScore);

    console.log(chalk.green(`✅ Health Analysis Complete - Score: ${analysis.healthScore}/100`));
    console.log(chalk.gray(`   - Priority Level: ${analysis.priority.toUpperCase()}`));
    console.log(chalk.gray(`   - Issues Found: ${analysis.issues.length}`));

    return {
      ...this.extractedData,
      analysis
    };
  }

  getExtractedData() {
    return this.extractedData;
  }
}
