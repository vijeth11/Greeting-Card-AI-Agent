import fs from "fs";
import OpenAI from "openai";
import { API_KEY } from "../environment.js";

const openai = new OpenAI({
  apiKey: API_KEY,
});

// Function to analyse a person from an image and return a description
async function analyse_person_from_image(image_path: string): Promise<string> {
  try {
    const imageBuffer = fs.readFileSync(image_path, "base64");
    const prompt = `
            Describe the physical appearance of the person in this image specifically for creating a cute, kawaii cartoon avatar.
            Focus on:
            1. Gender and approximate age group (e.g., young boy, woman).
            2. Hair color, length, and style.
            3. Eye color (if visible) and glasses (if worn).
            4. Facial hair (if any).
            5. Distinctive features (e.g., freckles, hat).
            
            Keep the description concise and descriptive (e.g., "a young woman with long brown hair and round glasses").
            Do not describe the clothing or background.
        `;
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "user",
          content: [
            { type: "input_text", text: prompt },
            {
              type: "input_image",
              detail: "high",
              image_url: `data:image/png;base64,${imageBuffer}`,
            },
          ],
        },
      ],
    });
    return response.output_text;
  } catch (error) {
    console.error("Error during image analysis:", error);
    return "Could not analyse the image.";
  }
}

export { analyse_person_from_image };
