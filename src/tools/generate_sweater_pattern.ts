import { generateImage } from "../helper/generate_image.js";

const generate_sweater_pattern = async ({
  motif,
}: {
  motif: string;
}): Promise<string> => {
  const image_path = `./static/holiday_sweater_pattern_${motif.replace(
    /\s+/g,
    "_"
  )}.png`;
  try {
    const prompt = `
        Design a seamless, tileable "ugly holiday sweater" pattern.
        The design should mimic a knitted wool texture with visible stitching details.
        Use a chaotic but festive color palette (reds, greens, whites, golds).
        The main motif on the design should be: {motif}
        
        View: Top-down, flat 2D texture map. 
        Do NOT show a shirt, a model, or folds. Show ONLY the rectangular pattern design.
        `;
    await generateImage(prompt, "square", image_path);
    return `Generated holiday sweater pattern with motif: ${motif} and path: ${image_path}`;
  } catch (error) {
    console.error("Error generating sweater pattern:", error);
    return `Failed to generate holiday sweater pattern with motif: ${motif}`;
  }
};

export { generate_sweater_pattern };
