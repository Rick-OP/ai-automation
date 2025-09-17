# AI-Powered Automation Workflow

A comprehensive demonstration of AI-driven system automation that showcases the complete pipeline from PC task extraction to intelligent decision-making using GPT-4o-mini and Pinecone vector database.

## 🚀 Overview

This project demonstrates a real-world AI automation workflow that:

1. **Extracts system data** from your PC (CPU, memory, processes, network)
2. **Queries similar patterns** from a Pinecone vector database
3. **Engineers contextual prompts** for AI processing
4. **Leverages GPT-4o-mini** for intelligent analysis and recommendations
5. **Parses structured AI output** and makes automated decisions
6. **Implements escalation logic** for critical system conditions

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   System Data   │───▶│  Pinecone Vector │───▶│   GPT-4o-mini   │
│   Extraction    │    │     Database     │    │   AI Analysis   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│ Health Analysis │    │ Similar Patterns │    │ Structured JSON │
│ & Prioritization│    │   Retrieval      │    │   Response      │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 ▼
                    ┌─────────────────────────┐
                    │   Decision Engine &     │
                    │   Escalation Logic      │
                    └─────────────────────────┘
```

## 📋 Prerequisites

- Node.js 18+ 
- OpenAI API key
- Pinecone API key and environment

## 🛠️ Installation

1. **Clone and setup the project:**
```bash
git clone <your-repo>
cd ai-automation
npm install
```

2. **Configure environment variables:**
```bash
cp env.example .env
```

3. **Edit `.env` with your API keys:**
```env
OPENAI_API_KEY=your_openai_api_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment_here
PINECONE_INDEX_NAME=ai-automation-demo
```

## 🚀 Usage

### Basic Run
```bash
npm start
```

### Development Mode (with auto-restart)
```bash
npm run dev
```

## 📊 What It Does

### Step 1: System Data Extraction
- Extracts CPU, memory, disk, and network information
- Analyzes running processes and system performance
- Calculates health score and identifies issues

### Step 2: Vector Database Query
- Generates system state vector (1536 dimensions)
- Queries Pinecone for similar historical patterns
- Retrieves relevant automation precedents

### Step 3: Prompt Engineering
- Combines system data with retrieved patterns
- Creates contextual prompts for AI analysis
- Ensures structured JSON output format

### Step 4: AI Processing
- Sends engineered prompt to GPT-4o-mini
- Receives structured analysis and recommendations
- Validates response format and completeness

### Step 5: Decision Making
- Parses AI recommendations into actionable tasks
- Prioritizes tasks by criticality and impact
- Implements escalation logic for critical conditions

### Step 6: Action Planning
- Categorizes tasks into immediate, scheduled, and monitoring actions
- Generates automation scripts and commands
- Creates comprehensive action logs

## 🎯 Example Output

```
🚀 AI-POWERED AUTOMATION WORKFLOW
==================================================

🔍 Step 1: Extracting PC System Data...
✅ System data extraction completed
   - Platform: win32
   - CPU: Intel Core i7-10700K
   - Memory Usage: 65.2%
   - Running Processes: 187

🌲 Step 2: Initializing Pinecone Vector Database...
✅ Pinecone initialized - Index: ai-automation-demo
📚 Seeding example automation patterns...
✅ Seeded 5 example patterns

🔍 Querying similar automation patterns...
✅ Found 3 similar patterns
   1. High Memory Usage Alert (Score: 0.847)
   2. CPU Overload Detection (Score: 0.723)
   3. Process Count Optimization (Score: 0.689)

🎯 Step 3: Engineering AI Prompt with Context...
✅ Prompt engineered successfully
   - System context: win32 system
   - Similar patterns: 3 found
   - Health score: 78/100

🤖 Step 4: Sending to GPT-4o-mini...
✅ AI response received
   - Tokens used: 1,247
   - Response length: 892 characters

📋 Step 5: Parsing AI Output...
✅ AI response parsed successfully
   - Analysis summary: System running well with minor optimizations needed
   - Health score: 78/100
   - Automation tasks: 3
   - Escalation needed: NO

🧠 Step 6: AI Decision Making & Logic Processing...
✅ Decision making completed
   - Immediate actions: 1
   - Scheduled actions: 2
   - Escalation actions: 0
   - Monitoring actions: 2

📊 AI ANALYSIS RESULTS
==================================================

🔍 SYSTEM ANALYSIS:
   Summary: System running well with minor optimizations needed
   Health Score: 78/100

💡 RECOMMENDATIONS:
   1. Optimize memory usage by closing unnecessary applications
   2. Schedule regular process cleanup
   3. Monitor CPU usage trends

🤖 AUTOMATION TASKS:
   Task 1: Memory Optimization [MEDIUM]
   Category: performance
   Duration: 10 minutes
   Description: Close unnecessary applications to free up memory
   Script: taskkill /f /im "unnecessary_app.exe"
   Expected: Reduced memory usage by 15-20%

⚡ IMMEDIATE ACTIONS:
   1. Memory Optimization [medium]
      Time: 10 minutes
      Description: Close unnecessary applications to free up memory

📅 SCHEDULED ACTIONS:
   1. Process Cleanup [medium]
      Scheduled: 12/15/2024, 2:45:30 PM
      Time: 15 minutes
   2. Performance Monitoring [low]
      Scheduled: 12/15/2024, 3:15:30 PM
      Time: 5 minutes

👁️  MONITORING ACTIONS:
   1. Memory Usage Monitoring [every 5 minutes]
      Priority: medium
   2. CPU Performance Tracking [every 5 minutes]
      Priority: medium

🎉 WORKFLOW COMPLETED SUCCESSFULLY!
==================================================
Started: 12/15/2024, 2:30:15 PM
Finished: 12/15/2024, 2:30:45 PM
Duration: 30 seconds

📈 WORKFLOW SUMMARY:
   ✅ System data extracted and analyzed
   ✅ Vector database queried for similar patterns
   ✅ AI prompt engineered with context
   ✅ GPT-4o-mini provided structured recommendations
   ✅ AI output parsed and validated
   ✅ Decision engine processed recommendations
   ✅ Automation tasks and escalation logic executed

✅ ESCALATION STATUS: NONE REQUIRED

🔮 NEXT STEPS:
   1. Review the automation tasks generated by AI
   2. Implement high-priority tasks immediately
   3. Schedule medium/low priority tasks
   4. Set up monitoring for identified metrics
   5. Run workflow periodically for continuous optimization
```

## 🔧 Configuration

### Pinecone Setup
The system automatically creates a Pinecone index with:
- **Dimension**: 1536 (OpenAI embedding compatible)
- **Metric**: cosine
- **Environment**: AWS us-east-1 (serverless)

### OpenAI Configuration
- **Model**: gpt-4o-mini
- **Temperature**: 0.3 (for consistent, structured output)
- **Max Tokens**: 2000
- **Response Format**: JSON object

## 📁 Project Structure

```
ai-automation/
├── src/
│   ├── config/
│   │   └── environment.js      # Environment configuration
│   ├── modules/
│   │   ├── systemExtractor.js  # PC data extraction
│   │   ├── pineconeClient.js   # Vector database operations
│   │   ├── promptEngine.js     # AI prompt engineering
│   │   ├── aiProcessor.js      # AI response processing
│   │   └── decisionEngine.js   # Decision making logic
│   └── index.js               # Main workflow orchestrator
├── package.json               # Dependencies and scripts
├── env.example               # Environment template
└── README.md                 # This file
```

## 🎨 Key Features

### ✅ Complete AI Pipeline
- End-to-end automation workflow
- Real-time system monitoring
- Intelligent decision making

### ✅ Vector Database Integration
- Historical pattern matching
- Similarity-based recommendations
- Scalable knowledge storage

### ✅ Advanced Prompt Engineering
- Context-aware prompt generation
- Structured output formatting
- Error handling and validation

### ✅ Escalation Logic
- Multi-level escalation system
- Critical condition detection
- Automated alert generation

### ✅ Professional Output
- Color-coded console logging
- Detailed progress tracking
- Comprehensive result summaries

## 🔮 Extensions

This foundation can be extended for:

- **Real system automation** (file management, process control)
- **Multi-system monitoring** (network-wide automation)
- **Custom AI models** (fine-tuned for specific domains)
- **Web dashboard** (visual monitoring interface)
- **API integration** (RESTful automation endpoints)
- **Scheduled execution** (cron-based automation)

## 📄 License

This project is licensed under GPL 3.0.

## 🤝 Contributing

This is a demonstration project. Not meant to use in real. Feel free to fork and enhance it for your own automation needs!
