# Spec: Ghana Card Personal Identification Number (PIN) (Ghana) — C

- **Package**: `ghana-card-personal-identification-number-with-c`
- **Source**: [`src/ghana_card_personal_identification_number.c`](../src/ghana_card_personal_identification_number.c)
- **Status**: implemented
- **Twin**: the Rust crate `ghana-card-personal-identification-number`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `ghana-card-personal-identification-number` components and validator; [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)

This file is the contract for the package and the source of truth. Where the code, the
Doxygen comments, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Ghana |
| ISO 3166 code | `GH` |
| Identifier | Ghana Card Personal Identification Number (PIN) |
| Native name | Ghana Card Personal Identification Number (PIN) |
| Check digit | none published |

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

Where a person finds it: Printed on the Ghana Card issued by the National Identification Authority (NIA); it is also the personal tax number (TIN) used by the Ghana Revenue Authority.

## Format

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

## Normalization

### `size_t ghana_card_personal_identification_number_compact(const char *value, char *out, size_t out_size)`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; `NULL` compacts to the empty string; returns the full length and writes at most `out_size` bytes, NUL included.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `GHA-123456789-1` | `GHA1234567891` |

## Contract

### `ghana_card_personal_identification_number_result ghana_card_personal_identification_number_validate(const char *value)`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.
- The rules are tried in this order and the first broken is returned:

1. `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH`: too few or too many characters once separators are removed.
3. `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK`, `Err(Error::K)` ↔ `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_K`).

- `ghana_card_personal_identification_number_validate` returns `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK` (zero) or exactly one of the five error kinds; `NULL` gives `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`.
- `ghana_card_personal_identification_number_is_valid(x)` is true exactly when `ghana_card_personal_identification_number_validate(x)` is `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK`.
- `ghana_card_personal_identification_number_compact(x, out, size)` returns the length of the compact form and, when `out` is not `NULL` and `size` is not zero, writes as much of it as fits followed by a NUL (as `snprintf` does); `out` may be `NULL` (then nothing is written).
- `ghana_card_personal_identification_number_parse(x, &v)` returns what `ghana_card_personal_identification_number_validate(x)` returns; on `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK`, `v.compact` holds the compact form, otherwise the empty string.
- `ghana_card_personal_identification_number_describe(k)` returns the fixed description of `k`, the same text as the Rust crate's `Display`.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` | `the wrong number of characters` | yes |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM` | `the check digit or check letter does not match` | no |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_DATE` | `an embedded date that is not a real calendar date` | no |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `00000000000000000000` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` |
| `0HA1234567891` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `§HA-123456789-1` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/ghana_card_personal_identification_number.c`, and the Rust twin's;
3. the Doxygen comments and the README;
4. the tests, including the worked examples table above.

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` component documentation.
