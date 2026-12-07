import mongoose from "mongoose";
import { envConfig } from "@/lib/config/env";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __deepsiMongoose: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__deepsiMongoose ?? {
  conn: null,
  promise: null,
};

globalThis.__deepsiMongoose = cached;

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(envConfig.mongoUri, {
        bufferCommands: false,
      })
      .then((instance) => instance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
