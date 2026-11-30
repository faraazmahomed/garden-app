/**
 * Gardening advice CLI module supporting months, seasons, and hemispheres.
 */

const readline = require("readline");

const SEASONAL_ADVICE = Object.freeze({
  Spring: "Prepare garden beds, add compost, and sow hardy spring seeds.",
  Summer: "Water deeply early in the morning, mulch soil, and watch for pests.",
  Autumn: "Rake fallen leaves, divide perennials, and plant cover crops.",
  Fall: "Rake fallen leaves, divide perennials, and plant cover crops.",
  Winter:
    "Protect tender plants from frost, prune dormant trees, and plan next season's layout.",
});

const MONTHLY_NOTES = Object.freeze({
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
});

const HEMISPHERE_SEASONS = Object.freeze({
  N: Object.freeze({
    12: "Winter",
    1: "Winter",
    2: "Winter",
    3: "Spring",
    4: "Spring",
    5: "Spring",
    6: "Summer",
    7: "Summer",
    8: "Summer",
    9: "Autumn",
    10: "Autumn",
    11: "Autumn",
  }),
  S: Object.freeze({
    12: "Summer",
    1: "Summer",
    2: "Summer",
    3: "Autumn",
    4: "Autumn",
    5: "Autumn",
    6: "Winter",
    7: "Winter",
    8: "Winter",
    9: "Spring",
    10: "Spring",
    11: "Spring",
  }),
});

/**
 * Normalize a season string to title case.
 * @param {string} season - Raw season input.
 * @returns {string} Capitalized season name or empty string.
 */
function normalizeSeason(season) {
  const cleaned = String(season || "").trim();
  if (!cleaned) {
    return "";
  }
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

/**
 * Parse and validate a month value from user input.
 * @param {string|number} rawMonth - Raw month input.
 * @returns {number|null} Valid integer month from 1 to 12, or null if invalid.
 */
function parseMonth(rawMonth) {
  const cleaned = String(rawMonth ?? "").trim();
  if (!cleaned) {
    return null;
  }
  const parsed = Number(cleaned);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 12) {
    return null;
  }
  return parsed;
}

/**
 * Resolve the season from an explicit input or from month and hemisphere.
 * @param {number|null} month - Validated month (1-12) or null.
 * @param {string} hemisphere - Hemisphere input ("N" or "S").
 * @param {string} [explicitSeason=""] - Optional user-entered season.
 * @returns {string} Resolved season name or "Unknown".
 */
function resolveSeason(month, hemisphere, explicitSeason = "") {
  const normalizedExplicit = normalizeSeason(explicitSeason);
  if (normalizedExplicit) {
    return normalizedExplicit;
  }
  const hemiKey = String(hemisphere || "").trim().toUpperCase();
  const seasonMap = HEMISPHERE_SEASONS[hemiKey];
  if (!seasonMap || month === null) {
    return "Unknown";
  }
  return seasonMap[month] || "Unknown";
}

/**
 * Retrieve seasonal gardening advice for a given season name.
 * @param {string} season - Season name.
 * @returns {string} Gardening advice string.
 */
function getSeasonalAdvice(season) {
  const normalized = normalizeSeason(season);
  return (
    SEASONAL_ADVICE[normalized] ||
    "Season not recognized; check soil moisture and keep tools clean."
  );
}

/**
 * Retrieve monthly gardening advice for a valid month number.
 * @param {number|null} month - Validated month (1-12) or null.
 * @returns {string} Monthly gardening tip or validation prompt.
 */
function getMonthlyAdvice(month) {
  if (month === null || !MONTHLY_NOTES[month]) {
    return "Enter a valid month number from 1 to 12.";
  }
  return MONTHLY_NOTES[month];
}

/**
 * Prompt the user interactively and display seasonal and monthly gardening tips.
 * @returns {void}
 */
function runCli() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Enter the month (1-12): ", (monthInput) => {
    const month = parseMonth(monthInput);
    rl.question(
      "Enter hemisphere (N for Northern, S for Southern): ",
      (hemisphereInput) => {
        rl.question(
          "Enter season (Spring, Summer, Autumn, Winter, or press Enter to auto-detect): ",
          (seasonInput) => {
            const season = resolveSeason(month, hemisphereInput, seasonInput);
            const displayMonth = month !== null ? month : monthInput.trim();

            console.log(`Season (${season}): ${getSeasonalAdvice(season)}`);
            console.log(`Month (${displayMonth}): ${getMonthlyAdvice(month)}`);
            rl.close();
          }
        );
      }
    );
  });
}

if (require.main === module) {
  runCli();
}

module.exports = {
  SEASONAL_ADVICE,
  MONTHLY_NOTES,
  HEMISPHERE_SEASONS,
  normalizeSeason,
  parseMonth,
  resolveSeason,
  getSeasonalAdvice,
  getMonthlyAdvice,
};
