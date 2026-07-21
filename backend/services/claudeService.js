const Anthropic = require("@anthropic-ai/sdk");
const systemPrompt = require("./prompts/menuNormalizationPrompt");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const normalizeMenu = async (menuData) => {
  try {
    const response = await client.messages.create({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: JSON.stringify(menuData),
        },
      ],
    });

    const text = response.content[0].text;

    return JSON.parse(text);

  } catch (error) {
    console.error("Claude Error:", error);

    throw new Error("Failed to normalize menu using Claude.");
  }
};

module.exports = {
  normalizeMenu,
};