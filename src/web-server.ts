import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { AgentInputItem, run } from "@openai/agents";
import { mcpServer, rootAgent } from "./root_agent.js";

// ES module equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Express
const app = express();
const PORT = 3000;

// Session storage (in production, use Redis or database)
const sessions = new Map<string, AgentInputItem[]>();

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "..", "public")));

// Serve generated images from static directory
app.use("/static", express.static(path.join(__dirname, "..", "static")));

// Serve uploaded images from upload directory
app.use("/upload", express.static(path.join(__dirname, "..", "upload")));

// Routes
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

// Chat API endpoint
app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    const { message, sessionId, imagePath, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!sessionId) {
      return res.status(400).json({ error: "Session ID is required" });
    }

    // Get or create session history
    let inputItems: AgentInputItem[] = sessions.get(sessionId) || [];

    // Add user message to history
    let userContent = message;

    // If there's an uploaded image, save it and include in the message
    if (imagePath && imagePath.startsWith("data:image")) {
      // Extract base64 data
      const matches = imagePath.match(/^data:image\/(\w+);base64,(.+)$/);
      if (matches) {
        const ext = matches[1];
        const data = matches[2];
        const filename = `upload_${Date.now()}.${ext}`;
        const uploadDir = path.join(__dirname, "..", "upload");

        // Create upload directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filepath = path.join(uploadDir, filename);
        fs.writeFileSync(filepath, Buffer.from(data, "base64"));

        userContent += `\n\n[User uploaded image: ${filepath}]`;
      }
    }

    inputItems.push({
      role: "user",
      content: userContent,
    });

    // Run agent
    const result = await run(rootAgent, inputItems);

    // Update session history
    sessions.set(sessionId, result.history);

    // Extract generated image paths from the response
    const generatedImages = extractImagePaths(result.finalOutput!);

    // Return response
    res.json({
      response: result.finalOutput,
      history: result.history,
      generatedImages: generatedImages,
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({
      error: "An error occurred processing your request",
      details: error.message,
    });
  }
});

// Helper function to extract image paths from response
function extractImagePaths(responseText: string): string[] {
  const imagePaths: string[] = [];

  // Pattern to match file paths ending with image extensions
  const pathRegex = /:\s*([^\s]+\.(?:png|jpg|jpeg|gif))/gi;
  let match;

  while ((match = pathRegex.exec(responseText)) !== null) {
    let imagePath = match[1];

    if (!imagePath) continue;

    // Convert absolute path to relative web path
    if (imagePath.includes("static")) {
      const staticIndex = imagePath.indexOf("static");
      if (staticIndex !== -1) {
        imagePath = "/" + imagePath.substring(staticIndex).replace(/\\/g, "/");
      }
    } else if (imagePath.includes("upload")) {
      const uploadIndex = imagePath.indexOf("upload");
      if (uploadIndex !== -1) {
        imagePath = "/" + imagePath.substring(uploadIndex).replace(/\\/g, "/");
      }
    }

    imagePaths.push(imagePath);
  }

  return imagePaths;
}

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Start server
async function startServer() {
  try {
    // Connect to MCP server first
    await mcpServer.connect();
    console.log("✅ Connected to MCP server");

    // Start Express server
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║     🎄 Holiday Magic Assistant - Web UI 🎄             ║
║                                                        ║
║     Server running on: http://localhost:${PORT}           ║
║                                                        ║
║     MCP Server: http://localhost:8000/mcp              ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down gracefully...");
  await mcpServer.close();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\n🛑 Shutting down gracefully...");
  await mcpServer.close();
  process.exit(0);
});

// Start the server
startServer().catch((error) => {
  console.error("Error starting server:", error);
  process.exit(1);
});
