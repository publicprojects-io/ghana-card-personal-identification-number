# Ghana Card Personal Identification Number (PIN) (Ghana)

Validate the **Ghana Card Personal Identification Number (PIN)** of **Ghana** across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Ghana, ISO 3166 code `GH` |
| Identifier | Ghana Card Personal Identification Number (PIN) |
| Native name | Ghana Card Personal Identification Number (PIN) |
| Example | `GHA-123456789-1` (compact form `GHA1234567891`) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length`, `Structure` |

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

**Where to find it:** Printed on the Ghana Card issued by the National Identification Authority (NIA); it is also the personal tax number (TIN) used by the Ghana Revenue Authority.

## Format and validation rules

**Format:** A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

**Rules:** Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/ghana-card-personal-identification-number-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/ghana-card-personal-identification-number-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/ghana-card-personal-identification-number-with-specifications/test-vectors.json)
- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`ghana-card-personal-identification-number-c`](ghana-card-personal-identification-number-c/) | [README](ghana-card-personal-identification-number-c/README.md) | [spec](ghana-card-personal-identification-number-c/spec/index.md) |
| C++ | [`ghana-card-personal-identification-number-cpp`](ghana-card-personal-identification-number-cpp/) | [README](ghana-card-personal-identification-number-cpp/README.md) | [spec](ghana-card-personal-identification-number-cpp/spec/index.md) |
| C# | [`ghana-card-personal-identification-number-csharp`](ghana-card-personal-identification-number-csharp/) | [README](ghana-card-personal-identification-number-csharp/README.md) | [spec](ghana-card-personal-identification-number-csharp/spec/index.md) |
| Elixir | [`ghana-card-personal-identification-number-elixir`](ghana-card-personal-identification-number-elixir/) | [README](ghana-card-personal-identification-number-elixir/README.md) | [spec](ghana-card-personal-identification-number-elixir/spec/index.md) |
| Go | [`ghana-card-personal-identification-number-go`](ghana-card-personal-identification-number-go/) | [README](ghana-card-personal-identification-number-go/README.md) | [spec](ghana-card-personal-identification-number-go/spec/index.md) |
| Java | [`ghana-card-personal-identification-number-java`](ghana-card-personal-identification-number-java/) | [README](ghana-card-personal-identification-number-java/README.md) | [spec](ghana-card-personal-identification-number-java/spec/index.md) |
| JavaScript | [`ghana-card-personal-identification-number-javascript`](ghana-card-personal-identification-number-javascript/) | [README](ghana-card-personal-identification-number-javascript/README.md) | [spec](ghana-card-personal-identification-number-javascript/spec/index.md) |
| Kotlin | [`ghana-card-personal-identification-number-kotlin`](ghana-card-personal-identification-number-kotlin/) | [README](ghana-card-personal-identification-number-kotlin/README.md) | [spec](ghana-card-personal-identification-number-kotlin/spec/index.md) |
| PHP | [`ghana-card-personal-identification-number-php`](ghana-card-personal-identification-number-php/) | [README](ghana-card-personal-identification-number-php/README.md) | [spec](ghana-card-personal-identification-number-php/spec/index.md) |
| Python | [`ghana-card-personal-identification-number-python`](ghana-card-personal-identification-number-python/) | [README](ghana-card-personal-identification-number-python/README.md) | [spec](ghana-card-personal-identification-number-python/spec/index.md) |
| Ruby | [`ghana-card-personal-identification-number-ruby`](ghana-card-personal-identification-number-ruby/) | [README](ghana-card-personal-identification-number-ruby/README.md) | [spec](ghana-card-personal-identification-number-ruby/spec/index.md) |
| Rust | [`ghana-card-personal-identification-number-rust`](ghana-card-personal-identification-number-rust/) | [README](ghana-card-personal-identification-number-rust/README.md) | [spec](ghana-card-personal-identification-number-rust/spec/index.md) |
| Swift | [`ghana-card-personal-identification-number-swift`](ghana-card-personal-identification-number-swift/) | [README](ghana-card-personal-identification-number-swift/README.md) | [spec](ghana-card-personal-identification-number-swift/spec/index.md) |
| TypeScript | [`ghana-card-personal-identification-number-typescript`](ghana-card-personal-identification-number-typescript/) | [README](ghana-card-personal-identification-number-typescript/README.md) | [spec](ghana-card-personal-identification-number-typescript/spec/index.md) |
| Zig | [`ghana-card-personal-identification-number-zig`](ghana-card-personal-identification-number-zig/) | [README](ghana-card-personal-identification-number-zig/README.md) | [spec](ghana-card-personal-identification-number-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
