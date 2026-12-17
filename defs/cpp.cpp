// ==== ghana-card-personal-identification-number
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!is_upper_alnum(s)) {
        return error_kind::characters;
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (s.size() < 12 || s.size() > 14) {
        return error_kind::length;
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    if (is_upper(s.substr(0, 3)) && is_digits(s.substr(3, s.size() - 4))) {
        return std::nullopt;
    }
    return error_kind::structure;
}
// TESTS
void test_covers_worked_cases() {
    expect("00000000000000000000", error_kind::length);
    expect("0HA1234567891", error_kind::structure);
}
