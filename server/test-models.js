import dotenv from 'dotenv';
dotenv.config();

async function listModels() {
  try {
    const apiKey = process.env.GOOGLE_AI_STUDIO_API_KEY;
    if (!apiKey) {
        console.log("No API key found in .env");
        return;
    }
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    if (data.error) {
        console.log("Error:", data.error.message);
        return;
    }
    console.log("Available models:", data.models.map(m => m.name));
  } catch (e) {
    console.error(e);
  }
}
listModels();
