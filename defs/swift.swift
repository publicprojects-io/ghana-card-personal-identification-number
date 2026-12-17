// ==== ghana-card-personal-identification-number
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if !isUpperAlnum(s) {
        return .characters
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if !(12...14).contains(s.count) {
        return .length
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    if isUpper(s[0..<3]) && isDigits(s[3..<(s.count - 1)]) {
        return nil
    }
    return .structure
}
// TESTS
func testCoversWorkedCases() {
    expect("00000000000000000000", .length)
    expect("0HA1234567891", .structure)
}
