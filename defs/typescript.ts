// ==== ghana-card-personal-identification-number
function validateCompact(s: string): ErrorKind | null {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!isUpperAlnum(s)) return "Characters";
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (!(s.length >= 12 && s.length <= 14)) return "Length";
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    return isUpper(s.slice(0, 3)) && isDigits(s.slice(3, s.length - 1)) ? null : "Structure";
}
// TESTS
test("covers worked cases", () => {
    expect(validate("00000000000000000000")).toEqual({ valid: false, error: "Length" });
    expect(validate("0HA1234567891")).toEqual({ valid: false, error: "Structure" });
});
