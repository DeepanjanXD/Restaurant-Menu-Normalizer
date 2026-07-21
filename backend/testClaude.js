require("dotenv").config();

const { normalizeMenu } = require("./services/claudeService");

async function test() {
  const sample = [
    {
      Restaurant: "Spice Route",
      "Item Name": "Paneer Tikka",
      Category: "Main Course",
      Price: "₹385",
      "Diet Tag": "Veg",
      Allergens: "dairy, nuts",
      Notes: "-"
    }
  ];

  try {
    const result = await normalizeMenu(sample);

    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error(error.message);
  }
}

test();