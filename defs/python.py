# ==== ghana-card-personal-identification-number
def _validate_compact(s: str) -> ErrorKind | None:
    # Only digits and upper-case letters may appear once the hyphens are removed.
    if not _is_upper_alnum(s):
        return ErrorKind.CHARACTERS
    # Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if not 12 <= len(s) <= 14:
        return ErrorKind.LENGTH
    # Positions 0-2 are the country prefix (letters) and everything up to the last character
    # is digits. The final character is left unchecked because its algorithm is unpublished.
    return None if _is_upper(s[:3]) and _is_digits(s[3:-1]) else ErrorKind.STRUCTURE
# TESTS
def test_covers_worked_cases() -> None:
    expect("00000000000000000000", ErrorKind.LENGTH)
    expect("0HA1234567891", ErrorKind.STRUCTURE)
