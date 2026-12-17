// ==== ghana-card-personal-identification-number
private fun validateCompact(s: String): ErrorKind? {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!isUpperAlnum(s)) {
        return ErrorKind.CHARACTERS
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (s.length < 12 || s.length > 14) {
        return ErrorKind.LENGTH
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    return if (isUpper(s.substring(0, 3)) && isDigits(s.substring(3, s.length - 1))) null else ErrorKind.STRUCTURE
}
// TESTS
@Test
fun coversWorkedCases() {
    expect("00000000000000000000", ErrorKind.LENGTH)
    expect("0HA1234567891", ErrorKind.STRUCTURE)
}
