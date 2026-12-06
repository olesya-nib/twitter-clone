import mongoose from "mongoose";
import assert from "node:assert";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mangoose: MongooseCache | undefined;
}

const cashed: MongooseCache = global.mangoose ?? {
  connection: null,
  promise: null,
};
global.mangoose = cashed;

export async function makeSureDbIsReady() {
  if (cashed.connection) {
    return cashed.connection;
  }

  const MONGODB_URI = process.env.MONGODB_URI;
  assert(
    MONGODB_URI,
    "Please define the MONGODB_URI environment variable inside .env.local",
  );

  if (!cashed.promise) {
    cashed.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
  }

  try {
    cashed.connection = await cashed.promise;
  } catch (error) {
    cashed.promise = null;
    throw error;
  }

  return cashed.connection;
}
