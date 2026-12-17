# PublicProjects.GhanaCardPersonalIdentificationNumber

Validate the **Ghana Card Personal Identification Number (PIN)** of **Ghana** in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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
dotnet add package PublicProjects.GhanaCardPersonalIdentificationNumber
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
GhanaCardPersonalIdentificationNumber.Validate("GHA-123456789-1"); // null
GhanaCardPersonalIdentificationNumber.IsValid("GHA-123456789-1"); // true

// A malformed value fails with the rule it broke.
GhanaCardPersonalIdentificationNumber.Validate("\u00a7HA-123456789-1"); // GhanaCardPersonalIdentificationNumberError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "GHA-123456789-1";
if (GhanaCardPersonalIdentificationNumber.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(GhanaCardPersonalIdentificationNumber.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(GhanaCardPersonalIdentificationNumberError error) => error switch
{
        GhanaCardPersonalIdentificationNumberError.Characters => "This number contains characters that are not allowed.",
        GhanaCardPersonalIdentificationNumberError.Length => "This number has the wrong number of characters.",
        GhanaCardPersonalIdentificationNumberError.Checksum => "This number looks mistyped: its check digit does not match.",
        GhanaCardPersonalIdentificationNumberError.Date => "The date of birth in this number is not a real date.",
        GhanaCardPersonalIdentificationNumberError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = GhanaCardPersonalIdentificationNumber.Validate("\u00a7HA-123456789-1");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(GhanaCardPersonalIdentificationNumber id) => $"stored {id.Value.Length} characters";

var id = GhanaCardPersonalIdentificationNumber.Parse("GHA-123456789-1");
Assert.Equal("GHA1234567891", id.Value);
Assert.Equal("stored 13 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("GHA1234567891", GhanaCardPersonalIdentificationNumber.Compact("GHA-123456789-1"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["GHA-123456789-1", "\u00a7HA-123456789-1", ""];
var accepted = inputs.Where(GhanaCardPersonalIdentificationNumber.IsValid).ToArray();
Assert.Equal(new[] { "GHA-123456789-1" }, accepted);

var problems = inputs.Select(GhanaCardPersonalIdentificationNumber.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<GhanaCardPersonalIdentificationNumberException>(() => GhanaCardPersonalIdentificationNumber.Parse("\u00a7HA-123456789-1"));
Assert.Equal(GhanaCardPersonalIdentificationNumberError.Characters, thrown.Error);
Assert.False(GhanaCardPersonalIdentificationNumber.TryParse("\u00a7HA-123456789-1", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `null` |
| `00000000000000000000` | `GhanaCardPersonalIdentificationNumberError.Length` |
| `0HA1234567891` | `GhanaCardPersonalIdentificationNumberError.Structure` |
| `§HA-123456789-1` | `GhanaCardPersonalIdentificationNumberError.Characters` |

## Format

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

## Validation rules

Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `GhanaCardPersonalIdentificationNumberError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§HA-123456789-1` |
| `GhanaCardPersonalIdentificationNumberError.Length` | too few or too many characters once separators are removed | `00000000000000000000` |
| `GhanaCardPersonalIdentificationNumberError.Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0HA1234567891` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `GhanaCardPersonalIdentificationNumber.Validate(string) : GhanaCardPersonalIdentificationNumberError?` | Check a value; on failure, name the rule it broke. |
| `GhanaCardPersonalIdentificationNumber.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `GhanaCardPersonalIdentificationNumber.Compact(string) : string` | The normalized form that is validated and stored. |
| `GhanaCardPersonalIdentificationNumber` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `GhanaCardPersonalIdentificationNumberError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `GhanaCardPersonalIdentificationNumber.Describe(GhanaCardPersonalIdentificationNumberError) : string` | A fixed description of each error kind. |
| `GhanaCardPersonalIdentificationNumberException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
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
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- [Specification](spec/index.md)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
