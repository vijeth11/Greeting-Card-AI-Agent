import { generateImage } from "../helper/generate_image.js";

const generate_holiday_scene = async ({
  interest,
}: {
  interest: string;
}): Promise<string> => {
  const image_path = `./static/holiday_scene_${interest.replace(
    /\s+/g,
    "_"
  )}.png`;

  try {
    const prompt = `
            Create a cozy, high-fidelity 3D render of a winter holiday scene.
            The scene should be warm and inviting with soft cinematic lighting.
            
            Seamlessly integrate the following specific theme/interest into the 
            holiday decor or landscape: ${interest}.
            
            The style should be whimsical but detailed.
            `;
    await generateImage(prompt, "landscape", image_path);
    return `Generated holiday scene image with interest: ${interest} and path: ${image_path}`;
  } catch (error) {
    console.error("Error generating image:", error);
    return `Failed to generate holiday scene image with interest: ${interest}`;
  }
};

export { generate_holiday_scene };
