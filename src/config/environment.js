import dotenv from 'dotenv';

dotenv.config();

export const config = {
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
  },
  pinecone: {
    apiKey: process.env.PINECONE_API_KEY,
    environment: process.env.PINECONE_ENVIRONMENT,
    indexName: process.env.PINECONE_INDEX_NAME || 'ai-automation-demo',
  },
};

export function validateConfig() {
  const missing = [];
  
  if (!config.openai.apiKey) missing.push('OPENAI_API_KEY');
  if (!config.pinecone.apiKey) missing.push('PINECONE_API_KEY');
  if (!config.pinecone.environment) missing.push('PINECONE_ENVIRONMENT');
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
  
  return true;
}
