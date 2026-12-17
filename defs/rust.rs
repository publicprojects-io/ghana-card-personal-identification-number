// ==== ghana-card-personal-identification-number
// EXAMPLE: "GHA-123456789-1"
/// Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check
/// character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is
/// not published, so the prefix and the shape are checked, not the checksum.
fn validate_compact(s: &str) -> Result<(), E> {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if !is_upper_alnum(s) {
        return Err(E::Characters);
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if !(12..=14).contains(&s.len()) {
        return Err(E::Length);
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    if is_upper(&s[..3]) && is_digits(&s[3..s.len() - 1]) { Ok(()) } else { Err(E::Structure) }
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("00000000000000000000"), Err(E::Length));
    assert_eq!(validate("0HA1234567891"), Err(E::Structure));
}
