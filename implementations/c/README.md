# ghana-card-personal-identification-number-with-c

Validate the **Ghana Card Personal Identification Number (PIN)** of **Ghana** in C.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C twin of the Rust crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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

Copy `include/ghana_card_personal_identification_number.h` and `src/ghana_card_personal_identification_number.c` into your project, or build the static library:

```sh
make            # build/libghana_card_personal_identification_number.a
make test       # unit tests, worked examples, README examples, and a sanitizer run
```

or with CMake:

```sh
cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
```

The library needs a C11 compiler and nothing else: no allocation in the common case, no global state, no locale. Include it as `#include "ghana_card_personal_identification_number.h"`.

## Quick start

```c
#include "ghana_card_personal_identification_number.h"

/* A well-formed value passes. */
ghana_card_personal_identification_number_validate("GHA-123456789-1"); /* GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK */
ghana_card_personal_identification_number_is_valid("GHA-123456789-1"); /* true */

/* A malformed value fails with the rule it broke. */
ghana_card_personal_identification_number_validate("§HA-123456789-1"); /* GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS */
```

## Tutorial

### 1. Validate what the user typed

```c
#include <assert.h>
#include "ghana_card_personal_identification_number.h"

void example_validate(void) {
    const char *typed = "GHA-123456789-1";
    if (ghana_card_personal_identification_number_validate(typed) == GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK) {
        /* Accept the value. */
    }
    assert(ghana_card_personal_identification_number_is_valid(typed));
}
```

### 2. Tell the user what is wrong

```c
#include <assert.h>
#include <string.h>
#include "ghana_card_personal_identification_number.h"

static const char *message(ghana_card_personal_identification_number_result result) {
    switch (result) {
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK:
        return "";
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS:
        return "This number contains characters that are not allowed.";
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH:
        return "This number has the wrong number of characters.";
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM:
        return "This number looks mistyped: its check digit does not match.";
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_DATE:
        return "The date of birth in this number is not a real date.";
    case GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE:
        return "This number does not follow the issuing rules.";
    }
    return "This number is not valid.";
}

void example_message(void) {
    assert(strcmp(message(ghana_card_personal_identification_number_validate("§HA-123456789-1")), "This number contains characters that are not allowed.") == 0);
}
```

### 3. Keep the validated value

```c
#include <assert.h>
#include <string.h>
#include "ghana_card_personal_identification_number.h"

void example_parse(void) {
    ghana_card_personal_identification_number_value id;
    if (ghana_card_personal_identification_number_parse("GHA-123456789-1", &id) == GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK) {
        /* id.compact holds the compact form, ready to store. */
        assert(strcmp(id.compact, "GHA1234567891") == 0);
    }
}
```

### 4. Normalize before storing

```c
#include <assert.h>
#include <string.h>
#include "ghana_card_personal_identification_number.h"

void example_compact(void) {
    char out[64];
    /* Returns the length the compact form needs, like snprintf. */
    size_t needed = ghana_card_personal_identification_number_compact("GHA-123456789-1", out, sizeof out);
    assert(needed < sizeof out);
    assert(strcmp(out, "GHA1234567891") == 0);
}
```

### 5. Check many values at once

```c
#include <assert.h>
#include "ghana_card_personal_identification_number.h"

void example_many(void) {
    const char *inputs[] = {"GHA-123456789-1", "§HA-123456789-1", ""};
    size_t accepted = 0;
    size_t problems = 0;
    for (size_t i = 0; i < sizeof inputs / sizeof inputs[0]; i++) {
        if (ghana_card_personal_identification_number_is_valid(inputs[i])) {
            accepted++;
        } else {
            problems++;
        }
    }
    assert(accepted == 1 && problems == 2);
}
```

### 6. Describe an invalid value

```c
#include <assert.h>
#include <string.h>
#include "ghana_card_personal_identification_number.h"

void example_describe(void) {
    ghana_card_personal_identification_number_result result = ghana_card_personal_identification_number_validate("§HA-123456789-1");
    assert(result == GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS);
    /* The description names the rule; it never contains any part of the input. */
    assert(strcmp(ghana_card_personal_identification_number_describe(result), "characters that cannot appear in this identifier") == 0);
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `GHA-123456789-1` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `00000000000000000000` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` |
| `0HA1234567891` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `§HA-123456789-1` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` |

## Format

A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine or ten), and the National Identification Authority does not publish the check-character algorithm, so check the prefix and shape, not the checksum.

## Validation rules

Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§HA-123456789-1` |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` | too few or too many characters once separators are removed | `00000000000000000000` |
| `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `0HA1234567891` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `ghana_card_personal_identification_number_result ghana_card_personal_identification_number_validate(const char *value)` | Check a value: `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK`, or the kind of the first rule it broke. |
| `bool ghana_card_personal_identification_number_is_valid(const char *value)` | Check a value when only yes or no matters. |
| `size_t ghana_card_personal_identification_number_compact(const char *value, char *out, size_t out_size)` | Write the normalized form that is validated and stored; returns the length it needs, like `snprintf`. |
| `ghana_card_personal_identification_number_validate_n`, `ghana_card_personal_identification_number_is_valid_n`, `ghana_card_personal_identification_number_compact_n` | The same, for a string given by pointer and length (which may hold NUL bytes). |
| `ghana_card_personal_identification_number_result ghana_card_personal_identification_number_parse(const char *value, ghana_card_personal_identification_number_value *out)` | Validate and keep the compact form in a `ghana_card_personal_identification_number_value`. |
| `const char *ghana_card_personal_identification_number_describe(ghana_card_personal_identification_number_result result)` | A short description of the rule, which never contains any part of the input. |
| `ghana_card_personal_identification_number_result` | `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_OK` (0), `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`, `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_LENGTH`, `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM`, `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_DATE`, `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE`. |

Every function is total over NUL-terminated strings, of any length and any bytes, and never reads or writes out of bounds. A `NULL` value is rejected as `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` (and compacts to the empty string). Every public symbol starts with `ghana_card_personal_identification_number_` or `GHANA_CARD_PERSONAL_IDENTIFICATION_NUMBER_`, so this library links together with the other libraries of its family. Full documentation is in the Doxygen comments of `include/ghana_card_personal_identification_number.h`.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Doxygen comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Built with `-std=c11 -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion`, and tested under AddressSanitizer and UndefinedBehaviorSanitizer; byte-level ASCII tests, as the Rust crate's.
- **No allocation in the common case.** The compact form is built in a 256-byte stack buffer; only a compact form longer than that (far beyond any identifier) is built on the heap, so even a very long string gets exactly the Rust crate's answer.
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
make test    # unit tests, worked examples, README examples, sanitizer run
make clean
```

## References

- [Ghana Card](https://en.wikipedia.org/wiki/Ghana_Card)
- [Specification](spec/index.md)
- Lily Design System `ghana-card-personal-identification-number-input` and `ghana-card-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
