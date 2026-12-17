// ==== ghana-card-personal-identification-number
private static E? ValidateCompact(string s)
{
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!IsUpperAlnum(s))
    {
        return E.Characters;
    }
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (s.Length is < 12 or > 14)
    {
        return E.Length;
    }
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    return IsUpper(s[..3]) && IsDigits(s[3..^1]) ? null : E.Structure;
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("00000000000000000000"));
    Assert.Equal(E.Structure, Id.Validate("0HA1234567891"));
}
