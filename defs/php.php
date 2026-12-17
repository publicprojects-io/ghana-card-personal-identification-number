// ==== ghana-card-personal-identification-number
private static function validateCompact(string $s): ?ErrorKind
{
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!self::isUpperAlnum($s)) {
        return ErrorKind::Characters;
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (strlen($s) < 12 || strlen($s) > 14) {
        return ErrorKind::Length;
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    return self::isUpper(substr($s, 0, 3)) && self::isDigits(substr($s, 3, -1)) ? null : ErrorKind::Structure;
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('00000000000000000000', ErrorKind::Length);
    $this->expect('0HA1234567891', ErrorKind::Structure);
}
