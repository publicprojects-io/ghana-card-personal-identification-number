# ghana-card-personal-identification-number-with-go

Validate the **Ghana Card Personal Identification Number (PIN)** of **Ghana** in Go.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Go twin of the Rust crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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
go get github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go
```

The module needs Go 1.22 or later. Import it as `ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"`.

## Quick start

```go
// A well-formed value passes.
ghana_card_personal_identification_number.Validate("GHA-123456789-1") // nil
ghana_card_personal_identification_number.IsValid("GHA-123456789-1") // true

// A malformed value fails with the rule it broke.
errors.Is(ghana_card_personal_identification_number.Validate("§HA-123456789-1"), ghana_card_personal_identification_number.Characters) // true
```

## Tutorial

### 1. Validate what the user typed

```go
package main

import (
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	typed := "GHA-123456789-1"
	if err := ghana_card_personal_identification_number.Validate(typed); err == nil {
		// Accept the value.
		fmt.Println("accepted")
	}
	// Output:
	// accepted
}
```

### 2. Tell the user what is wrong

```go
package main

import (
	"errors"
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	message := func(err error) string {
		switch {
		case errors.Is(err, ghana_card_personal_identification_number.Characters):
			return "This number contains characters that are not allowed."
		case errors.Is(err, ghana_card_personal_identification_number.Length):
			return "This number has the wrong number of characters."
		case errors.Is(err, ghana_card_personal_identification_number.Checksum):
			return "This number looks mistyped: its check digit does not match."
		case errors.Is(err, ghana_card_personal_identification_number.Date):
			return "The date of birth in this number is not a real date."
		case errors.Is(err, ghana_card_personal_identification_number.Structure):
			return "This number does not follow the issuing rules."
		}
		return "This number is not valid."
	}

	fmt.Println(message(ghana_card_personal_identification_number.Validate("§HA-123456789-1")))
	// Output:
	// This number contains characters that are not allowed.
}
```

### 3. Keep the validated value

```go
package main

import (
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	id, err := ghana_card_personal_identification_number.Parse("GHA-123456789-1")
	if err != nil {
		panic(err)
	}
	fmt.Println(id)
	fmt.Printf("stored %d characters\n", len(id.String()))
	// Output:
	// GHA1234567891
	// stored 13 characters
}
```

### 4. Normalize before storing

```go
package main

import (
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	fmt.Println(ghana_card_personal_identification_number.Compact("GHA-123456789-1"))
	// Output:
	// GHA1234567891
}
```

### 5. Check many values at once

```go
package main

import (
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	inputs := []string{"GHA-123456789-1", "§HA-123456789-1", ""}
	var accepted []string
	problems := 0
	for _, value := range inputs {
		if ghana_card_personal_identification_number.IsValid(value) {
			accepted = append(accepted, value)
		} else {
			problems++
		}
	}
	fmt.Println(len(accepted), problems)
	// Output:
	// 1 2
}
```

### 6. Catch an invalid value

```go
package main

import (
	"errors"
	"fmt"

	ghana_card_personal_identification_number "github.com/publicprojects-io/ghana-card-personal-identification-number/implementations/go"
)

func main() {
	_, err := ghana_card_personal_identification_number.Parse("§HA-123456789-1")
	var kind ghana_card_personal_identification_number.ErrorKind
	fmt.Println(errors.As(err, &kind), kind == ghana_card_personal_identification_number.Characters)
	fmt.Println(err)
	// Output:
	// true true
	// characters that cannot appear in this identifier
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `nil` |
| `00000000000000000000` | `ghana_card_personal_identification_number.Length` |
| `0HA1234567891` | `ghana_card_personal_identification_number.Structure` |
| `§HA-123456789-1` | `ghana_card_personal_identification_number.Characters` |

## Format

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

## Validation rules

Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§HA-123456789-1` |
| `Length` | too few or too many characters once separators are removed | `00000000000000000000` |
| `Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0HA1234567891` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `Validate(value string) error` | Check a value; on failure, return the `ErrorKind` of the rule it broke. |
| `IsValid(value string) bool` | Check a value when only yes or no matters. |
| `Compact(value string) string` | The normalized form that is validated and stored. |
| `GhanaCardPersonalIdentificationNumber` | A validated value: `Parse` (returns an error), `String`, `MarshalText`, `UnmarshalText`; comparable with `==`. |
| `ErrorKind` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`; implements `error`, so `errors.Is` and `errors.As` work. |

Every exported function is total over strings: none panics. Full documentation is in the Go doc comments (`go doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Go doc comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `go vet` clean; byte-level ASCII tests, as the Rust crate's.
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
go test ./...   # unit tests, worked examples and the README examples
go vet ./...
```

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- [Specification](spec/index.md)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
