// ==== ghana-card-personal-identification-number
func validateCompact(s string) ErrorKind {
	// Only digits and upper-case letters may appear once the hyphens are removed.
	if !isUpperAlnum(s) {
		return Characters
	}
	// Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
	if len(s) < 12 || len(s) > 14 {
		return Length
	}
	// Positions 0-2 are the country prefix (letters) and everything up to the last character
	// is digits. The final character is left unchecked because its algorithm is unpublished.
	if isUpper(s[:3]) && isDigits(s[3:len(s)-1]) {
		return none
	}
	return Structure
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "00000000000000000000", Length)
	expect(t, "0HA1234567891", Structure)
}
