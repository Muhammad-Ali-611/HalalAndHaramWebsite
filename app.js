const products = [
  {
    name: "Oreo Original Cookies",
    barcode: "044000032246",
    country: "United States",
    category: "Cookies",
    aliases: ["oreo", "chocolate sandwich cookies"],
    status: "halal",
    confidence: 86,
    ingredients:
      "unbleached enriched flour, sugar, palm oil, cocoa, high fructose corn syrup, leavening, soy lecithin, chocolate",
    notes: ["No pork, alcohol, or animal-derived gelatin found in this sample record."],
  },
  {
    name: "Indomie Mi Goreng Instant Noodles",
    barcode: "089686170013",
    country: "Indonesia",
    category: "Instant noodles",
    aliases: ["indomie", "mi goreng", "mie goreng"],
    status: "halal",
    confidence: 88,
    ingredients: "wheat flour, palm oil, salt, sugar, soy sauce powder, spices, onion, garlic",
    notes: ["No haram ingredients found in this sample record. Verify the package certification in your region."],
  },
  {
    name: "Almarai Fresh Milk",
    barcode: "6281007001085",
    country: "Saudi Arabia",
    category: "Dairy",
    aliases: ["almarai milk", "fresh milk"],
    status: "halal",
    confidence: 92,
    ingredients: "fresh cow milk, vitamin d3",
    notes: ["Plain milk is generally halal when no alcohol or animal-derived additives are present."],
  },
  {
    name: "Barbican Malt Beverage",
    barcode: "6281036100011",
    country: "United Arab Emirates",
    category: "Drink",
    aliases: ["barbican", "malt drink"],
    status: "halal",
    confidence: 84,
    ingredients: "carbonated water, barley malt, sugar, citric acid, natural flavor",
    notes: ["Listed as a non-alcoholic malt beverage in this sample record. Check label alcohol percentage locally."],
  },
  {
    name: "Nestle Milo Chocolate Malt Powder",
    barcode: "9556001212522",
    country: "Malaysia",
    category: "Drink powder",
    aliases: ["milo", "chocolate malt"],
    status: "halal",
    confidence: 86,
    ingredients: "malt extract, milk powder, cocoa, sugar, palm oil, vitamins, soy lecithin",
    notes: ["No haram ingredients found in this sample record. Check regional label and certification."],
  },
  {
    name: "Walkers Cheese and Onion Crisps",
    barcode: "5000328375218",
    country: "United Kingdom",
    category: "Chips",
    aliases: ["walkers crisps", "cheese onion chips"],
    status: "doubtful",
    confidence: 66,
    ingredients: "potatoes, vegetable oils, cheese powder, whey powder, natural flavoring, rennet",
    notes: ["Cheese flavor and rennet need source verification."],
  },
  {
    name: "Haribo Goldbears",
    barcode: "4001686301227",
    country: "Germany",
    category: "Candy",
    aliases: ["haribo", "gummy bears", "goldbears"],
    status: "doubtful",
    confidence: 70,
    ingredients: "glucose syrup, sugar, gelatin, dextrose, fruit juice, flavoring",
    notes: ["Gelatin source varies by market, so this requires halal certification or manufacturer verification."],
  },
  {
    name: "Marshmallow Candy",
    barcode: "555555555555",
    country: "United States",
    category: "Candy",
    aliases: ["marshmallow", "marshmallows"],
    status: "haram",
    confidence: 94,
    ingredients: "corn syrup, sugar, pork gelatin, dextrose, artificial flavor",
    notes: ["Pork gelatin is a haram ingredient."],
  },
  {
    name: "Sparkling Apple Juice",
    barcode: "777777777777",
    country: "France",
    category: "Drink",
    aliases: ["apple juice", "sparkling juice"],
    status: "halal",
    confidence: 90,
    ingredients: "carbonated apple juice, vitamin c, natural apple flavor",
    notes: ["No alcohol or animal-derived ingredients found in this sample record."],
  },
  {
    name: "Toblerone Milk Chocolate",
    barcode: "7614500010013",
    country: "Switzerland",
    category: "Chocolate",
    aliases: ["toblerone", "swiss chocolate"],
    status: "doubtful",
    confidence: 72,
    ingredients: "sugar, whole milk powder, cocoa butter, cocoa mass, honey, almond nougat, soy lecithin",
    notes: ["No obvious haram ingredient in this sample record, but certification can vary by country."],
  },
  {
    name: "Pocky Chocolate Biscuit Sticks",
    barcode: "4901005510010",
    country: "Japan",
    category: "Snack",
    aliases: ["pocky", "biscuit sticks"],
    status: "doubtful",
    confidence: 67,
    ingredients: "wheat flour, sugar, vegetable oil, whole milk powder, cocoa powder, shortening, flavoring",
    notes: ["Shortening and flavoring need source verification."],
  },
  {
    name: "Samyang Buldak Ramen",
    barcode: "8801073110502",
    country: "South Korea",
    category: "Instant noodles",
    aliases: ["samyang", "buldak", "hot chicken ramen"],
    status: "doubtful",
    confidence: 62,
    ingredients: "wheat flour, palm oil, sauce, artificial chicken flavor, soy sauce, yeast extract",
    notes: ["Chicken flavoring requires halal source verification unless the package has halal certification."],
  },
  {
    name: "Maggi 2-Minute Noodles Masala",
    barcode: "8901058848008",
    country: "India",
    category: "Instant noodles",
    aliases: ["maggi masala", "maggi noodles"],
    status: "doubtful",
    confidence: 70,
    ingredients: "wheat flour, palm oil, salt, spices, hydrolyzed groundnut protein, flavor enhancer",
    notes: ["No obvious haram ingredient in this sample record, but flavor enhancers and regional labels should be checked."],
  },
  {
    name: "Tim Tam Original",
    barcode: "9310072002086",
    country: "Australia",
    category: "Biscuits",
    aliases: ["tim tam", "arnotts tim tam"],
    status: "doubtful",
    confidence: 68,
    ingredients: "wheat flour, sugar, vegetable oil, cocoa, milk solids, flavors, soy lecithin",
    notes: ["Flavor source and certification can vary by region."],
  },
  {
    name: "Cadbury Dairy Milk",
    barcode: "7622210497055",
    country: "United Kingdom",
    category: "Chocolate",
    aliases: ["cadbury", "dairy milk"],
    status: "doubtful",
    confidence: 74,
    ingredients: "milk, sugar, cocoa butter, cocoa mass, vegetable fats, emulsifiers, flavorings",
    notes: ["No pork or alcohol detected in this sample record, but certification depends on the local product."],
  },
  {
    name: "Coca-Cola Original Taste",
    barcode: "5449000000996",
    country: "Global",
    category: "Soft drink",
    aliases: ["coca cola", "coke"],
    status: "halal",
    confidence: 82,
    ingredients: "carbonated water, sugar, caramel color, phosphoric acid, natural flavors, caffeine",
    notes: ["No haram ingredients found in this sample record. Natural flavors should still be verified for strict checks."],
  },
  {
    name: "Nutella Hazelnut Spread",
    barcode: "3017620422003",
    country: "Italy",
    category: "Spread",
    aliases: ["nutella", "hazelnut spread"],
    status: "doubtful",
    confidence: 76,
    ingredients: "sugar, palm oil, hazelnuts, skimmed milk powder, cocoa, soy lecithin, vanillin",
    notes: ["No obvious haram ingredient in this sample record, but certification may vary by market."],
  },
  {
    name: "Kinder Bueno",
    barcode: "8000500037560",
    country: "Italy",
    category: "Chocolate",
    aliases: ["kinder bueno", "bueno"],
    status: "doubtful",
    confidence: 70,
    ingredients: "milk chocolate, sugar, palm oil, wheat flour, hazelnuts, whey powder, flavoring",
    notes: ["Whey and flavoring source should be checked."],
  },
  {
    name: "Lotus Biscoff Cookies",
    barcode: "5410126116954",
    country: "Belgium",
    category: "Cookies",
    aliases: ["biscoff", "lotus cookies"],
    status: "halal",
    confidence: 82,
    ingredients: "wheat flour, sugar, vegetable oils, candy sugar syrup, soy flour, cinnamon",
    notes: ["No haram or doubtful animal-derived ingredients found in this sample record."],
  },
  {
    name: "Doritos Nacho Cheese",
    barcode: "028400642036",
    country: "United States",
    category: "Chips",
    aliases: ["doritos", "nacho cheese chips"],
    status: "doubtful",
    confidence: 61,
    ingredients: "corn, vegetable oil, cheddar cheese, whey, buttermilk, natural flavors, enzymes",
    notes: ["Cheese enzymes and natural flavors need source verification."],
  },
  {
    name: "Pringles Original",
    barcode: "038000138416",
    country: "United States",
    category: "Chips",
    aliases: ["pringles"],
    status: "halal",
    confidence: 80,
    ingredients: "dried potatoes, vegetable oil, corn flour, wheat starch, rice flour, maltodextrin, salt",
    notes: ["No haram ingredients found in this sample record."],
  },
  {
    name: "Brazilian Beef Sausage",
    barcode: "7890000000012",
    country: "Brazil",
    category: "Meat",
    aliases: ["beef sausage", "sausage"],
    status: "doubtful",
    confidence: 58,
    ingredients: "beef, water, salt, spices, smoke flavor, collagen casing",
    notes: ["Meat requires halal slaughter verification, and collagen casing source should be checked."],
  },
  {
    name: "Turkish Delight Rose",
    barcode: "8690000000018",
    country: "Turkiye",
    category: "Candy",
    aliases: ["turkish delight", "lokum"],
    status: "halal",
    confidence: 84,
    ingredients: "sugar, corn starch, water, rose flavor, citric acid",
    notes: ["No animal-derived gelatin or alcohol detected in this sample record."],
  },
  {
    name: "South African Biltong",
    barcode: "6000000000015",
    country: "South Africa",
    category: "Meat",
    aliases: ["biltong", "dried beef"],
    status: "doubtful",
    confidence: 57,
    ingredients: "beef, vinegar, salt, coriander, pepper, spices",
    notes: ["Beef requires halal slaughter verification; vinegar source should also be checked."],
  },
  {
    name: "Mexican Vanilla Cookies",
    barcode: "7500000000019",
    country: "Mexico",
    category: "Cookies",
    aliases: ["vanilla cookies", "galletas"],
    status: "doubtful",
    confidence: 64,
    ingredients: "wheat flour, sugar, vegetable shortening, vanilla extract, soy lecithin",
    notes: ["Vanilla extract may contain alcohol and shortening needs source verification."],
  },
  {
    name: "Canadian Maple Granola Bar",
    barcode: "0600000000017",
    country: "Canada",
    category: "Snack bar",
    aliases: ["granola bar", "maple bar"],
    status: "doubtful",
    confidence: 73,
    ingredients: "rolled oats, maple syrup, brown rice syrup, canola oil, natural flavor, soy lecithin",
    notes: ["Natural flavor source should be verified."],
  },
];

const ingredientRules = {
  haram: [
    "pork",
    "bacon",
    "ham",
    "lard",
    "pork gelatin",
    "wine",
    "beer",
    "rum",
    "vodka",
    "whiskey",
    "carmine",
    "cochineal",
  ],
  doubtful: [
    "gelatin",
    "natural flavor",
    "natural flavors",
    "enzymes",
    "rennet",
    "mono and diglycerides",
    "e471",
    "whey",
    "animal fat",
    "shortening",
    "vanilla extract",
    "collagen",
    "collagen casing",
    "chicken flavor",
    "artificial chicken flavor",
    "flavoring",
    "flavorings",
    "malt extract",
  ],
  halalSignals: ["halal certified", "vegetarian", "vegan", "plant based", "kosher gelatin"],
};

const form = document.querySelector("#checkerForm");
const clearButton = document.querySelector("#clearButton");
const productNameInput = document.querySelector("#productName");
const ingredientsInput = document.querySelector("#ingredients");
const resultCard = document.querySelector("#resultCard");
const sampleGrid = document.querySelector("#sampleGrid");

function normalize(value) {
  return value.trim().toLowerCase();
}

function findProduct(query) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return null;
  }

  return products.find((product) => {
    const searchableText = normalize(
      [product.name, product.barcode, product.country, product.category, ...(product.aliases || [])].join(" "),
    );

    return (
      product.barcode === normalizedQuery ||
      searchableText.includes(normalizedQuery) ||
      normalizedQuery.includes(normalize(product.name))
    );
  });
}

function findMatches(text, terms) {
  const normalizedText = normalize(text);
  return terms.filter((term) => normalizedText.includes(term));
}

function analyzeProduct(productQuery, ingredientQuery) {
  const matchedProduct = findProduct(productQuery);
  const combinedIngredients = [matchedProduct?.ingredients, ingredientQuery].filter(Boolean).join(", ");
  const haramMatches = findMatches(combinedIngredients, ingredientRules.haram);
  const doubtfulMatches = findMatches(combinedIngredients, ingredientRules.doubtful).filter(
    (term) => !haramMatches.some((match) => term.includes(match) || match.includes(term)),
  );
  const halalSignals = findMatches(`${productQuery} ${combinedIngredients}`, ingredientRules.halalSignals);

  if (matchedProduct && !ingredientQuery.trim()) {
    return {
      title: matchedProduct.name,
      status: matchedProduct.status,
      confidence: matchedProduct.confidence,
      summary: statusCopy[matchedProduct.status],
      reasons: matchedProduct.notes,
      tags: buildProductTags(matchedProduct, halalSignals),
    };
  }

  if (haramMatches.length > 0) {
    return {
      title: matchedProduct?.name || productQuery || "Ingredient scan",
      status: "haram",
      confidence: Math.min(98, 88 + haramMatches.length * 3),
      summary: statusCopy.haram,
      reasons: haramMatches.map((match) => `${formatTerm(match)} was found and is commonly considered haram.`),
      tags: [...buildProductTags(matchedProduct), ...haramMatches],
    };
  }

  if (doubtfulMatches.length > 0 || matchedProduct?.status === "doubtful") {
    const reasons = [
      ...doubtfulMatches.map((match) => `${formatTerm(match)} may be animal-derived or alcohol-based.`),
      ...(matchedProduct?.status === "doubtful" ? matchedProduct.notes : []),
    ];

    return {
      title: matchedProduct?.name || productQuery || "Ingredient scan",
      status: "doubtful",
      confidence: 68,
      summary: statusCopy.doubtful,
      reasons: [...new Set(reasons)],
      tags: [...new Set([...buildProductTags(matchedProduct), ...doubtfulMatches])],
    };
  }

  if (matchedProduct?.status === "halal" || halalSignals.length > 0 || combinedIngredients.trim()) {
    return {
      title: matchedProduct?.name || productQuery || "Ingredient scan",
      status: "halal",
      confidence: matchedProduct?.confidence || (halalSignals.length > 0 ? 84 : 72),
      summary: statusCopy.halal,
      reasons: [
        matchedProduct?.notes?.[0] || "No haram or doubtful ingredients were found in the text you provided.",
      ],
      tags: [...new Set([...buildProductTags(matchedProduct), ...halalSignals])],
    };
  }

  return {
    title: productQuery || "Unknown product",
    status: "doubtful",
    confidence: 45,
    summary: "Not enough information to decide. Add ingredients or check for a halal certification mark.",
    reasons: ["The product was not found in the sample database and no ingredients were entered."],
    tags: [],
  };
}

const statusCopy = {
  halal: "This product appears halal based on the available information.",
  haram: "This product appears haram because a prohibited ingredient was detected.",
  doubtful: "This product needs more verification before it should be considered halal.",
};

function buildProductTags(product, extraTags = []) {
  if (!product) {
    return extraTags;
  }

  return [product.country, product.category, product.barcode, ...extraTags].filter(Boolean);
}

function formatTerm(term) {
  return term
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function renderResult(result) {
  resultCard.innerHTML = `
    <div class="result-top">
      <div>
        <span class="status-pill ${result.status}">${escapeHtml(result.status)}</span>
        <h3 class="result-title">${escapeHtml(result.title)}</h3>
        <p class="result-summary">${escapeHtml(result.summary)}</p>
      </div>
      <div class="confidence">
        <span>Confidence</span>
        <strong>${result.confidence}%</strong>
      </div>
    </div>
    <div class="meter" aria-label="Confidence ${result.confidence}%">
      <span style="width: ${result.confidence}%"></span>
    </div>
    <ul class="reason-list">
      ${result.reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}
    </ul>
    ${
      result.tags.length
        ? `<div class="tag-row">${result.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>`
        : ""
    }
  `;
}

function renderSamples() {
  sampleGrid.innerHTML = products
    .map(
      (product) => `
        <article class="sample-card">
          <span class="status-pill ${product.status}">${escapeHtml(product.status)}</span>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="sample-meta">${escapeHtml(product.country)} · ${escapeHtml(product.category)}</p>
          <p>${escapeHtml(product.ingredients)}</p>
          <button class="button ghost" type="button" data-barcode="${escapeHtml(product.barcode)}">Check sample</button>
        </article>
      `,
    )
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = analyzeProduct(productNameInput.value, ingredientsInput.value);
  renderResult(result);
});

clearButton.addEventListener("click", () => {
  form.reset();
  resultCard.innerHTML = `
    <div class="empty-state">
      <span class="empty-icon">?</span>
      <h3>No product checked yet</h3>
      <p>Type a name, barcode, or ingredients to see a halal status.</p>
    </div>
  `;
});

sampleGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-barcode]");

  if (!button) {
    return;
  }

  const product = products.find((item) => item.barcode === button.dataset.barcode);
  productNameInput.value = product.barcode;
  ingredientsInput.value = product.ingredients;
  renderResult(analyzeProduct(product.barcode, product.ingredients));
  document.querySelector("#checker").scrollIntoView({ behavior: "smooth" });
});

renderSamples();
