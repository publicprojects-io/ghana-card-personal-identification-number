# ==== ghana-card-personal-identification-number
defp validate_compact(s) do
  cond do
    # Only digits and upper-case letters may appear once the hyphens are removed.
    not is_upper_alnum(s) ->
      {:error, :characters}

    # Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    byte_size(s) not in 12..14 ->
      {:error, :length}

    # Positions 0-2 are the country prefix (letters) and everything up to the last character
    # is digits. The final character is left unchecked because its algorithm is unpublished.
    is_upper(binary_part(s, 0, 3)) and is_digits(binary_part(s, 3, byte_size(s) - 4)) ->
      :ok

    true ->
      {:error, :structure}
  end
end
# TESTS
test "covers worked cases" do
  expect("00000000000000000000", :length)
  expect("0HA1234567891", :structure)
end
