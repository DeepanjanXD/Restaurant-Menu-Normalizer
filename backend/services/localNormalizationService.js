const normalizeMenu = (menu) => {
  return menu.map((item) => {
    const priceText =
      item.Price ||
      item.price ||
      item["Item Price"] ||
      "0";

    return {
      itemName:
        item["Item Name"] ||
        item.Item ||
        item.itemName ||
        item.Name ||
        item.name ||
        "",

      category:
        item.Category ||
        item.category ||
        "Uncategorized",

      description:
        item.Description ||
        item.description ||
        "",

      price: Number(
        String(priceText).replace(/[^\d.]/g, "")
      ),

      currency:
        item.Currency ||
        "INR",

      dietary:
        item["Dietary Tags"] ||
        item.Dietary ||
        item.dietary ||
        "Unknown",

      allergens:
        item.Allergens
          ? item.Allergens
              .split(",")
              .map((a) => a.trim())
          : [],
    };
  });
};

module.exports = { normalizeMenu };