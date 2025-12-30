import { FastMCP } from "fastmcp";
import { z } from "zod";
import { generate_holiday_scene } from "./tools/generate_holiday_scene.js";
import { generate_sweater_pattern } from "./tools/generate_sweater_pattern.js";
import { generate_wearing_sweater } from "./tools/generate_wearing_sweater.js";

const server = new FastMCP({
  name: "Greeting Card MCP Server",
  version: "1.0.0",
});

// Tool to generate holiday scene image
server.addTool({
  name: "generate_holiday_scene",
  description: "Generate a holiday scene image",
  parameters: z.object({
    interest: z
      .string()
      .describe(
        "A description of the user's interests (e.g., 'birds', 'music')."
      ),
  }),
  timeoutMs: 120000,
  execute: generate_holiday_scene,
});

// Simple add numbers tool
server.addTool({
  name: "add",
  description: "Adds two numbers together.",
  parameters: z.object({
    a: z.number(),
    b: z.number(),
  }),
  execute: async ({ a, b }) => {
    console.log(`Adding ${a} and ${b}`);
    return String(a + b);
  },
});

// Tool to generate holiday sweater pattern
server.addTool({
  name: "generate_sweater_pattern",
  description: `
    Generate a holidays sweater pattern
    
    Args:
        motif: A description of the pattern on the sweater (e.g., "snowflake pattern", "reindeer pattern").`,
  parameters: z.object({
    motif: z.string(),
  }),
  timeoutMs: 120000,
  execute: generate_sweater_pattern,
});

// Tool to generate wearing sweater avatar
server.addTool({
  name: "generate_wearing_sweater",
  description: `
    Generate a cute, kawaii, cartoon-style character wearing a sweater with the specified pattern.
    
    Args:
        image_path: Optional absolute path to an uploaded photo of the user. If provided, the avatar will resemble the user.
    `,
  parameters: z.object({
    image_path: z.string().optional(),
  }),
  timeoutMs: 120000,
  execute: generate_wearing_sweater,
});

server.start({
  transportType: "httpStream",
  httpStream: {
    port: 8000,
  },
});
