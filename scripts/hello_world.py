#!/usr/bin/env python3
"""Multilingual Hello World script with colorful terminal output."""

import argparse
from typing import Optional


# ANSI color codes
COLORS: list[str] = [
    "\033[91m",  # Red
    "\033[92m",  # Green
    "\033[93m",  # Yellow
    "\033[94m",  # Blue
    "\033[95m",  # Magenta
    "\033[96m",  # Cyan
    "\033[97m",  # White
    "\033[38;5;208m",  # Orange
    "\033[38;5;141m",  # Purple
    "\033[38;5;49m",   # Teal
]
RESET: str = "\033[0m"

# Hello World translations
TRANSLATIONS: dict[str, tuple[str, str]] = {
    "EN": ("English", "Hello World!"),
    "ES": ("Spanish", "¡Hola Mundo!"),
    "FR": ("French", "Bonjour le Monde!"),
    "DE": ("German", "Hallo Welt!"),
    "JA": ("Japanese", "こんにちは世界！"),
    "ZH": ("Chinese", "你好世界！"),
    "AR": ("Arabic", "مرحبا بالعالم!"),
    "HI": ("Hindi", "नमस्ते दुनिया!"),
    "PT": ("Portuguese", "Olá Mundo!"),
    "RU": ("Russian", "Привет мир!"),
}


def print_hello(language_code: Optional[str] = None) -> None:
    """Print Hello World in one or all languages.

    Args:
        language_code: Optional two-letter language code (e.g., 'EN', 'ES').
                      If None, prints all languages.
    """
    if language_code:
        code = language_code.upper()
        if code not in TRANSLATIONS:
            print(f"Unknown language code: {code}")
            print(f"Available codes: {', '.join(TRANSLATIONS.keys())}")
            return
        lang_name, greeting = TRANSLATIONS[code]
        color = COLORS[list(TRANSLATIONS.keys()).index(code) % len(COLORS)]
        print(f"{color}  [{code}] {greeting}{RESET}")
    else:
        print("🌍 Hello World in Many Languages:")
        for i, (code, (lang_name, greeting)) in enumerate(TRANSLATIONS.items()):
            color = COLORS[i % len(COLORS)]
            print(f"{color}  [{code}] {greeting}{RESET}")


def main() -> None:
    """Parse arguments and run the script."""
    parser = argparse.ArgumentParser(
        description="Print 'Hello World' in multiple languages with colorful output."
    )
    parser.add_argument(
        "--language", "-l",
        type=str,
        metavar="CODE",
        help="Print greeting in a specific language (e.g., EN, ES, FR)"
    )
    parser.add_argument(
        "--all", "-a",
        action="store_true",
        default=True,
        dest="all_languages",
        help="Print greetings in all languages (default)"
    )

    args = parser.parse_args()

    if args.language:
        print_hello(args.language)
    else:
        print_hello()


if __name__ == "__main__":
    main()
