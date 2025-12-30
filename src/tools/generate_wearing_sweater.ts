import { analyse_person_from_image } from "../helper/analyse_person.js";
import { generateImage } from "../helper/generate_image.js";

const generate_wearing_sweater = async ({
  image_path,
}: {
  image_path?: string | undefined;
}): Promise<string> => {
  try {
    let person_description = "a happy person";
    if (image_path) {
      console.log("Image path:", image_path);
      person_description = await analyse_person_from_image(image_path);
      console.log("Person description:", person_description);
    }
    const generated_image_path = `./static/wearing_sweater_${person_description.replace(
      /\s+/g,
      "_"
    )}.png`;
    const prompt = `
             Generate a cute, kawaii, cartoon-style 3D render of ${person_description} wearing a knitted sweater.
        
        Sweater Pattern: Use the pattern in the attached image.
        
        Style:
        - Cute, chibi, or cartoon aesthetic.
        - Bright, cheerful colors.
        - Soft lighting, high fidelity 3D render (like a high-quality toy or animation character).
        - The character should be facing the camera and smiling.
        - The character should resemble the description: {person_description}
        
        Background: Simple, festive, or winter-themed background that complements the character.
        `;
    await generateImage(prompt, "portrait", generated_image_path);
    return `Generated wearing sweater avatar with person description: ${person_description} and path: ${generated_image_path}`;
  } catch (error) {
    console.error("Error generating sweater avatar:", error);
    return `Failed to generate wearing sweater avatar`;
  }
};

export { generate_wearing_sweater };
