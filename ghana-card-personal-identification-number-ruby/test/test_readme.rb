# frozen_string_literal: true

# The README's code examples, run as tests so that the README cannot drift from the code. Each
# line "expression # => value" in the README is an assertion here. Generated from the same
# snippets as the README.

require "minitest/autorun"
require "publicprojects/ghana_card_personal_identification_number"

class TestGhanaCardPersonalIdentificationNumberReadme < Minitest::Test
  # README: Quick start.
  def test_quick_start
    # A well-formed value passes.
    assert_nil(PublicProjects::GhanaCardPersonalIdentificationNumber.validate("GHA-123456789-1"))
    assert_equal(true, PublicProjects::GhanaCardPersonalIdentificationNumber.valid?("GHA-123456789-1"))

    # A malformed value fails with the rule it broke.
    assert_equal(:characters, PublicProjects::GhanaCardPersonalIdentificationNumber.validate("\u{a7}HA-123456789-1"))
  end

  # README: 1. Validate what the user typed.
  def test_tutorial_1
    typed = "GHA-123456789-1"
    assert_nil(PublicProjects::GhanaCardPersonalIdentificationNumber.validate(typed))
    assert_equal(true, PublicProjects::GhanaCardPersonalIdentificationNumber.valid?(typed))
  end

  # README: 2. Tell the user what is wrong.
  def test_tutorial_2
    messages = {
      characters: "This number contains characters that are not allowed.",
      length: "This number has the wrong number of characters.",
      checksum: "This number looks mistyped: its check digit does not match.",
      date: "The date of birth in this number is not a real date.",
      structure: "This number does not follow the issuing rules."
    }

    error = PublicProjects::GhanaCardPersonalIdentificationNumber.validate("\u{a7}HA-123456789-1")
    assert_equal(:characters, error)
    assert_equal("This number contains characters that are not allowed.", messages.fetch(error))
  end

  # README: 3. Keep the validated value.
  def test_tutorial_3
    number = PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.parse("GHA-123456789-1")
    assert_equal("GHA1234567891", number.value)
    assert_equal("GHA1234567891", number.to_s)
    assert_equal("stored 13 characters", "stored #{number.value.length} characters")
  end

  # README: 4. Normalize before storing.
  def test_tutorial_4
    assert_equal("GHA1234567891", PublicProjects::GhanaCardPersonalIdentificationNumber.compact("GHA-123456789-1"))
  end

  # README: 5. Check many values at once.
  def test_tutorial_5
    inputs = ["GHA-123456789-1", "\u{a7}HA-123456789-1", ""]
    assert_equal(["GHA-123456789-1"], inputs.select { |value| PublicProjects::GhanaCardPersonalIdentificationNumber.valid?(value) })
    assert_equal(2, inputs.count { |value| PublicProjects::GhanaCardPersonalIdentificationNumber.validate(value) })
  end

  # README: 6. Catch an invalid value.
  def test_tutorial_6
    error =
      begin
        PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.parse("\u{a7}HA-123456789-1")
      rescue PublicProjects::GhanaCardPersonalIdentificationNumber::Error => e
        e
      end
    assert_equal(:characters, error.kind)
    assert_equal("characters that cannot appear in this identifier", error.message)
    assert_equal("characters that cannot appear in this identifier", PublicProjects::GhanaCardPersonalIdentificationNumber.describe(:characters))

    assert_nil(PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.try_parse("\u{a7}HA-123456789-1"))
  end
end
