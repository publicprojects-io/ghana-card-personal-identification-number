// ==== ghana-card-personal-identification-number
static E validate_compact(const char *s, size_t n) {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!is_upper_alnum(s, n)) {
        return E_CHARACTERS;
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (n < 12 || n > 14) {
        return E_LENGTH;
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    if (is_upper(s, 3) && is_digits(s + 3, n - 4)) {
        return E_OK;
    }
    return E_STRUCTURE;
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("00000000000000000000", E_LENGTH);
    expect("0HA1234567891", E_STRUCTURE);
}
