import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth.js";
import { appRouter } from "../routers.js";
import { createContext } from "./context.js";
import { serveStatic, setupVite } from "./vite.js";
import uploadRouter from "../upload.js";
import { syncSupabaseSession, supabaseAuthMiddleware } from "../supabase-auth.js";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

export function createApp() {
  const app = express();

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Supabase Auth middleware
  app.use(supabaseAuthMiddleware);

  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);

  // Supabase Auth sync endpoint
  app.post("/api/auth/supabase-sync", syncSupabaseSession);

  // File upload API
  app.use("/api", uploadRouter);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
      onError: ({ path, error }) => {
        console.error(`[tRPC] Error on ${path}:`, error);
      },
    })
  );

  // development mode uses Vite, production mode uses static files in non-serverless env
  if (process.env.NODE_ENV === "development") {
    // Vite will be setup separately in startServer
  } else if (!process.env.VERCEL) {
    serveStatic(app);
  }

  return app;
}

async function startServer() {
  const app = createApp();
  const server = createServer(app);

  // Setup Vite in development
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

// Only start server if not in Vercel (serverless) environment
if (!process.env.VERCEL) {
  startServer().catch(console.error);
}

