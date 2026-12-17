# ==== ghana-card-personal-identification-number
def validate_compact(s)
  # Only digits and upper-case letters may appear once the hyphens are removed.
  return :characters unless is_upper_alnum(s)
  # Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
  return :length unless (12..14).cover?(s.length)

  # Positions 0-2 are the country prefix (letters) and everything up to the last character
  # is digits. The final character is left unchecked because its algorithm is unpublished.
  is_upper(s[0...3]) && is_digits(s[3...(s.length - 1)]) ? nil : :structure
end
# TESTS
def test_covers_worked_cases
  assert_kind "00000000000000000000", :length
  assert_kind "0HA1234567891", :structure
end
