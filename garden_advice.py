"""Gardening advice CLI tool supporting seasons, months, and hemispheres."""

SEASONAL_ADVICE: dict[str, str] = {
    "Spring": "Prepare garden beds, add compost, and sow hardy spring seeds.",
    "Summer": "Water deeply early in the morning, mulch soil, and watch for pests.",
    "Autumn": "Rake fallen leaves, divide perennials, and plant cover crops.",
    "Fall": "Rake fallen leaves, divide perennials, and plant cover crops.",
    "Winter": (
        "Protect tender plants from frost, prune dormant trees, and plan next"
        " season's layout."
    ),
}

MONTHLY_NOTES: dict[int, str] = {
    1: (
        "Check irrigation lines and prune dormant or summer growth as suited to"
        " your zone."
    ),
    2: "Prepare beds and refresh soil compost ahead of seasonal transitions.",
    3: "Monitor changing day length and adjust watering schedules.",
    4: "Feed active plants and refresh mulch layers.",
    5: "Thin seedlings and protect roots from temperature swings.",
    6: "Balance mid-year watering, mulching, and pest checks.",
    7: "Audit garden tools and top up compost piles.",
    8: "Prepare beds for upcoming seasonal shifts.",
    9: "Refresh potting mix and start indoor or early outdoor sowing.",
    10: "Weed actively before weeds set seed.",
    11: "Adjust irrigation for warmer or cooler spells in your region.",
    12: "Harvest mature crops and log what thrived this year.",
}

HEMISPHERE_SEASONS: dict[str, dict[int, str]] = {
    "N": {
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
    },
    "S": {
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
    },
}


def resolve_season(
    month: int, hemisphere: str, explicit_season: str = ""
) -> str:
    """Resolve the active season from an explicit name or month and hemisphere.

    Args:
        month: Month number from 1 to 12.
        hemisphere: Hemisphere indicator ("N" for Northern, "S" for Southern).
        explicit_season: Optional season name entered by the user.

    Returns:
        Normalized season name, or "Unknown" if neither input resolves.
    """
    if explicit_season.strip():
        return explicit_season.strip().capitalize()
    hemi_key = hemisphere.strip().upper()
    return HEMISPHERE_SEASONS.get(hemi_key, {}).get(month, "Unknown")


def get_seasonal_advice(season: str) -> str:
    """Return configured gardening advice for a given season.

    Args:
        season: Name of the season (Spring, Summer, Autumn, Fall, or Winter).

    Returns:
        Seasonal gardening advice string or a fallback message.
    """
    return SEASONAL_ADVICE.get(
        season.strip().capitalize(),
        "Season not recognized; check soil moisture and keep tools clean.",
    )


def get_monthly_advice(month: int) -> str:
    """Return configured monthly gardening advice for months 1 to 12.

    Args:
        month: Integer month from 1 (January) to 12 (December).

    Returns:
        Monthly gardening tip string or a validation prompt.
    """
    return MONTHLY_NOTES.get(
        month, "Enter a valid month number from 1 to 12."
    )


def main() -> None:
    """Prompt for month, hemisphere, and optional season, then print advice."""
    try:
        month = int(input("Enter the month (1-12): ").strip())
    except ValueError:
        print("Invalid input: please enter a whole number between 1 and 12.")
        return

    hemisphere = input("Enter hemisphere (N for Northern, S for Southern): ")
    season_input = input(
        "Enter season (or press Enter to auto-detect from month): "
    )
    season = resolve_season(month, hemisphere, season_input)

    print(f"Season ({season}): {get_seasonal_advice(season)}")
    print(f"Month ({month}): {get_monthly_advice(month)}")


if __name__ == "__main__":
    main()
