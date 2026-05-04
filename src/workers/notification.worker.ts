import { Worker } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis(process.env.UPSTASH_REDIS_REST_URL!, {
  maxRetriesPerRequest: null,
});

export const notificationWorker = new Worker(
  "notifications",
  async (job) => {
    console.log(`Processing notification for user ${job.data.userId}: ${job.data.type}`);
    
    // Logic for daily check-ins, reminders, etc.
    // Integrate with Resend or SMS if needed
    
    if (job.name === "daily-checkin") {
      // Send reminder
    }
  },
  { connection }
);
