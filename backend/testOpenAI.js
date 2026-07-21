require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  try {
    const response = await client.responses.create({
      model: "gpt-5-mini",
      input: "Reply with only the word: SUCCESS",
    });

    console.log(response.output_text);
  } catch (error) {
    console.error("Error:");
    console.error(error.message);

    if (error.status) {
      console.error("Status:", error.status);
    }
  }
}

test();