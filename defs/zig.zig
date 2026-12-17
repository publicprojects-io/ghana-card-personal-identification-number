// ==== ghana-card-personal-identification-number
/// The longest compact form a valid value can have.
const max_compact_length: usize = 14;

fn validateCompact(s: []const u8) ?ErrorKind {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!isUpperAlnum(s)) return .characters;
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (s.len < 12 or s.len > 14) return .length;
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    if (isUpper(s[0..3]) and isDigits(s[3 .. s.len - 1])) return null;
    return .structure;
}
// TESTS
test "covers_worked_cases" {
    try expect("00000000000000000000", .length);
    try expect("0HA1234567891", .structure);
}
