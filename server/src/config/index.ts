import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || 'healthify_jwt_secret_key_production_2026',
  jwtExpiresIn: '7d',
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/healthify_db?schema=public',
  aiProvider: process.env.AI_PROVIDER || 'openai',
  openAiApiKey: process.env.OPENAI_API_KEY || 'your_api_key_here',
};
