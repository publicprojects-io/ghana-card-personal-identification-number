# Spec: Ghana Card Personal Identification Number (PIN) (Ghana) — C#

- **Package**: `PublicProjects.GhanaCardPersonalIdentificationNumber`
- **Source**: [`src/PublicProjects.GhanaCardPersonalIdentificationNumber/GhanaCardPersonalIdentificationNumber.cs`](../src/PublicProjects.GhanaCardPersonalIdentificationNumber/GhanaCardPersonalIdentificationNumber.cs)
- **Status**: implemented
- **Twin**: the Rust crate `ghana-card-personal-identification-number`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `ghana-card-personal-identification-number` components and validator; [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `GhanaCardPersonalIdentificationNumber.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `GHA-123456789-1` | `GHA1234567891` |

## Contract

### `GhanaCardPersonalIdentificationNumber.Validate(string value) : GhanaCardPersonalIdentificationNumberError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.
- The rules are tried in this order and the first broken is returned:

1. `GhanaCardPersonalIdentificationNumberError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `GhanaCardPersonalIdentificationNumberError.Length`: too few or too many characters once separators are removed.
3. `GhanaCardPersonalIdentificationNumberError.Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `GhanaCardPersonalIdentificationNumberError.K`).

- `GhanaCardPersonalIdentificationNumber.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `GhanaCardPersonalIdentificationNumber.Parse(x)` throws `GhanaCardPersonalIdentificationNumberException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `GhanaCardPersonalIdentificationNumber.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `GhanaCardPersonalIdentificationNumberError.Characters` | `characters that cannot appear in this identifier` | yes |
| `GhanaCardPersonalIdentificationNumberError.Length` | `the wrong number of characters` | yes |
| `GhanaCardPersonalIdentificationNumberError.Checksum` | `the check digit or check letter does not match` | no |
| `GhanaCardPersonalIdentificationNumberError.Date` | `an embedded date that is not a real calendar date` | no |
| `GhanaCardPersonalIdentificationNumberError.Structure` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `null` |
| `00000000000000000000` | `GhanaCardPersonalIdentificationNumberError.Length` |
| `0HA1234567891` | `GhanaCardPersonalIdentificationNumberError.Structure` |
| `§HA-123456789-1` | `GhanaCardPersonalIdentificationNumberError.Characters` |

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
2. the code in `src/PublicProjects.GhanaCardPersonalIdentificationNumber/GhanaCardPersonalIdentificationNumber.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` component documentation.
