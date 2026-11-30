# Starter gardening advice script based on month and season.
# TODO: Replace hardcoded season/month dictionaries with a cleaner config structure or external data.
# TODO: Extract advice lookup and input validation into well-documented functions with docstrings.
# TODO: Support hemisphere selection (Northern vs. Southern) instead of assuming one hemisphere.

month = int(input("Enter the month (1-12): "))
season = input("Enter the season (Spring, Summer, Autumn, Winter): ").strip().capitalize()

# Hardcoded seasonal tips
if season == "Spring":
    advice = "Prepare garden beds, add compost, and sow hardy spring seeds."
elif season == "Summer":
    advice = "Water deeply early in the morning, mulch soil, and watch for pests."
elif season == "Autumn":
    advice = "Rake fallen leaves, divide perennials, and plant cover crops."
elif season == "Winter":
    advice = "Protect tender plants from frost, prune dormant trees, and plan next season's layout."
else:
    advice = "Season not recognized; check soil moisture and keep tools clean."

# Hardcoded monthly focus notes
monthly_notes = {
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
}

month_tip = monthly_notes.get(month, "Enter a valid month number from 1 to 12.")

print(f"Season ({season}): {advice}")
print(f"Month ({month}): {month_tip}")
