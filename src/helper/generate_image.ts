import fs from "fs";
import path from "path";
import OpenAI from "openai";
import { API_KEY } from "../environment.js";

const openai = new OpenAI({
  apiKey: API_KEY,
});

// Function to generate an image using OpenAI's DALL-E model
async function generateImage(
  prompt: string,
  image_type: "landscape" | "portrait" | "square",
  outputPath: string
) {
  let size:
    | "1024x1024"
    | "1536x1024"
    | "1024x1536"
    | "1792x1024"
    | "1024x1792" = "1024x1024";

  switch (image_type) {
    case "landscape":
      size = "1792x1024";
      break;
    case "portrait":
      size = "1024x1792";
      break;
    case "square":
      size = "1024x1024";
      break;
  }
  try {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    const result = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      size,
      quality: "standard",
      response_format: "b64_json",
    });

    if (result && result.data && result.data.length > 0) {
      const image_base64 = result.data[0]!.b64_json;
      const imageBuffer = Buffer.from(image_base64!, "base64");
      fs.writeFileSync(outputPath, imageBuffer);
    } else {
      throw new Error("No image data received from OpenAI. check console");
    }
  } catch (error) {
    console.error("Error during image generation:", error);
    throw error;
  }
}

export { generateImage };
