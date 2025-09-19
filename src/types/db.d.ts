declare module '@/lib/db' {
  import { Db, MongoClient } from 'mongodb';
  
  export function getDatabase(): Promise<Db>;
  export function getClient(): Promise<MongoClient>;
  export function connectToDatabase(): Promise<{ db: Db; client: MongoClient }>;
  export function closeDatabase(): Promise<void>;
}
