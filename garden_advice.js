// Starter gardening advice module based on month and season.
// TODO: Replace hardcoded switch/object structures with clean configuration data.
// TODO: Break logic into reusable, documented functions with JSDoc comments.
// TODO: Add hemisphere awareness so seasonal advice matches Northern and Southern regions.

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Hardcoded seasonal tips
function getSeasonalAdvice(season) {
  switch (season.trim().toLowerCase()) {
    case "spring":
      return "Prepare garden beds, add compost, and sow hardy spring seeds.";
    case "summer":
      return "Water deeply early in the morning, mulch soil, and watch for pests.";
    case "autumn":
    case "fall":
      return "Rake fallen leaves, divide perennials, and plant cover crops.";
    case "winter":
      return "Protect tender plants from frost, prune dormant trees, and plan next season's layout.";
    default:
      return "Season not recognized; check soil moisture and keep tools clean.";
  }
}

// Hardcoded monthly focus notes
const monthlyNotes = {
  1: "Start summer pruning or order seed catalogs depending on your climate.",
  2: "Check irrigation lines and prepare early beds.",
  3: "Transition crops for changing day length and monitor soil temperature.",
  4: "Feed active plants and refresh mulch layers.",
  5: "Thin seedlings and harden off transplants.",
  6: "Peak mid-year care: balance watering and pest checks.",
  7: "Audit garden tools and top up compost piles.",
  8: "Prepare beds for upcoming seasonal shifts.",
  9: "Refresh potting mix and start indoor or early outdoor sowing.",
  10: "Weed actively before weeds set seed.",
  11: "Increase watering frequency during warmer or drier spells.",
  12: "Harvest mature crops and log what thrived this year.",
};

rl.question("Enter the month (1-12): ", (monthInput) => {
  const month = Number(monthInput.trim());
  rl.question("Enter the season (Spring, Summer, Autumn, Winter): ", (seasonInput) => {
    const advice = getSeasonalAdvice(seasonInput);
    const monthTip =
      Number.isInteger(month) && month >= 1 && month <= 12
        ? monthlyNotes[month]
        : "Enter a valid month number from 1 to 12.";

    console.log(`Season (${seasonInput.trim()}): ${advice}`);
    console.log(`Month (${month}): ${monthTip}`);
    rl.close();
  });
});
