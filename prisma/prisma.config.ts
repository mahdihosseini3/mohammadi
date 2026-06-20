    // prisma/prisma.config.ts
    import { defineConfig } from '@prisma/nextjs-monorepo';
    import dotenv from 'dotenv';

    // Load environment variables from .env file
    dotenv.config();

    export default defineConfig({
      // Define your datasources here. Prisma will pick the correct one based on the environment.
      datasources: {
        db: {
          url: process.env.DATABASE_URL, // Reads DATABASE_URL from .env
          // adapter: "postgresql", // این خط در صورتی لازم است که از adapter خاصی استفاده کنی
        },
      },
      // Other configurations like generators can also be placed here
      // generate: {
      //   output: '../app/generated/prisma', // اگر مسیر output را لازم داری، اینجا قرار بده
      // },
      // migrate: {
      //   // ... migration specific configurations
      // }
    });
