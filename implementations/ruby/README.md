# ghana-card-personal-identification-number-with-ruby

Validate the **Ghana Card Personal Identification Number (PIN)** of **Ghana** in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust): same rules, same results.

## Introduction

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

**Where to find it:** Printed on the Ghana Card issued by the National Identification Authority (NIA); it is also the personal tax number (TIN) used by the Ghana Revenue Authority.

| | |
|---|---|
| Country | Ghana, ISO 3166 code `GH` |
| Identifier | Ghana Card Personal Identification Number (PIN) |
| Native name | Ghana Card Personal Identification Number (PIN) |
| Check digit | none published; format rules only |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
gem install publicprojects-ghana-card-personal-identification-number
```

Or in a Gemfile:

```ruby
gem "publicprojects-ghana-card-personal-identification-number"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/ghana_card_personal_identification_number"`; everything lives in the module `PublicProjects::GhanaCardPersonalIdentificationNumber`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/ghana_card_personal_identification_number"

# A well-formed value passes.
PublicProjects::GhanaCardPersonalIdentificationNumber.validate("GHA-123456789-1") # => nil
PublicProjects::GhanaCardPersonalIdentificationNumber.valid?("GHA-123456789-1") # => true

# A malformed value fails with the rule it broke.
PublicProjects::GhanaCardPersonalIdentificationNumber.validate("§HA-123456789-1") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/ghana_card_personal_identification_number"

typed = "GHA-123456789-1"
PublicProjects::GhanaCardPersonalIdentificationNumber.validate(typed) # => nil
PublicProjects::GhanaCardPersonalIdentificationNumber.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/ghana_card_personal_identification_number"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::GhanaCardPersonalIdentificationNumber.validate("§HA-123456789-1")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/ghana_card_personal_identification_number"

number = PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.parse("GHA-123456789-1")
number.value # => "GHA1234567891"
number.to_s # => "GHA1234567891"
"stored #{number.value.length} characters" # => "stored 13 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/ghana_card_personal_identification_number"

PublicProjects::GhanaCardPersonalIdentificationNumber.compact("GHA-123456789-1") # => "GHA1234567891"
```

### 5. Check many values at once

```ruby
require "publicprojects/ghana_card_personal_identification_number"

inputs = ["GHA-123456789-1", "§HA-123456789-1", ""]
inputs.select { |value| PublicProjects::GhanaCardPersonalIdentificationNumber.valid?(value) } # => ["GHA-123456789-1"]
inputs.count { |value| PublicProjects::GhanaCardPersonalIdentificationNumber.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/ghana_card_personal_identification_number"

error =
  begin
    PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.parse("§HA-123456789-1")
  rescue PublicProjects::GhanaCardPersonalIdentificationNumber::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::GhanaCardPersonalIdentificationNumber.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier.try_parse("§HA-123456789-1") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `nil` |
| `00000000000000000000` | `:length` |
| `0HA1234567891` | `:structure` |
| `§HA-123456789-1` | `:characters` |

## Format

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

## Validation rules

Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§HA-123456789-1` |
| `:length` | too few or too many characters once separators are removed | `00000000000000000000` |
| `:structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0HA1234567891` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::GhanaCardPersonalIdentificationNumber.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::GhanaCardPersonalIdentificationNumber::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
- **Same as Rust.** Results match the Rust crate `ghana-card-personal-identification-number` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. This scheme publishes no check-digit algorithm, so format rules are all that can be checked.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- [Specification](spec/index.md)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
