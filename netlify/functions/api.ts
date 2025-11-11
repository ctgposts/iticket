import serverless from "serverless-http";
import { createServer } from "../../server";

// Create the Express server
const app = createServer();

// Configure for serverless environment
app.set("trust proxy", true);

// Ensure NODE_ENV is set to production for serverless
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "production";
}

// Export the serverless handler
export const handler = serverless(app, {
  binary: false,
});
