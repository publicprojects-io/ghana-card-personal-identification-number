---
title: "Algorithm: Ghana Card Personal Identification Number (PIN) (Ghana)"
identifier: ghana-card-personal-identification-number
version: 0.1.0
status: accepted
---

# Algorithm: Ghana Card Personal Identification Number (PIN) (Ghana)

This document defines `validate` and `compact` exactly. It is written from the reference
implementation, the Rust crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust) (validator `ghana-card-personal-identification-number`), and
its comments; an implementation that follows it gives the same result as the Rust crate for every
input ([REQ-11](requirements.md#req-11)).

## Conventions

- Strings are sequences of characters (Unicode scalar values). `len(s)` is the number of
  **bytes** of the UTF-8 encoding of `s`; once a step has established that `s` is all ASCII,
  bytes and characters coincide. Where a length is measured before the ASCII check, the steps
  say so.
- Positions are 0-based. `s[i]` is the character at position `i`; `s[a..b]` is the characters
  at positions `a` to `b - 1`; `s[a..]` runs to the end.
- `report K` stops and returns the error kind `K`; `accept` stops and returns success. `x mod n`
  is the non-negative remainder. Integer arithmetic is exact unless a step says otherwise.
- `code(c)` is the code point of a character; `utf8(s)` is the sequence of bytes of the UTF-8
  encoding of `s`. Character tests are ASCII-only: a digit is `0`-`9`,
  an upper-case letter is `A`-`Z`, and no other Unicode digit or letter qualifies.
- Helpers called by name are defined in [Helpers](#helpers) at the end.

## Overview

```text
function validate(value):
    return validate_compact(compact(value))

function is_valid(value):
    return validate(value) is success
```

Normalization: `compact(value) = strip_separators(value)`: every space, full stop `.`, hyphen-minus `-` and solidus `/` is removed; nothing else is touched. See [strip_separators](#strip_separators).

Summary of the rules: Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not published, so the prefix and the shape are checked, not the checksum.

The error kinds this identifier can report, in the order its rules first reach them:

1. `Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `Length`: too few or too many characters once separators are removed.
3. `Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

The check-character algorithm is not published, so no checksum is applied; the prefix and the
shape are checked.

1. **Characters.** `is_upper_alnum(s)` must hold (non-empty, only ASCII digits and upper-case
   letters), else report `Characters`.
2. **Length.** `len(s)` must be 12 to 14, else report `Length` (`s` is ASCII after step 1).
3. **Layout.** `s[0..3]` must be upper-case letters (`is_upper`) and `s[3..len(s) - 1]` (8 to
   10 characters) all digits (`is_digits`), else report `Structure`. The last character is not
   checked: it may be any digit or upper-case letter.
4. Accept.

## Pseudocode

```text
function validate_compact(s):
    if not is_upper_alnum(s):
        report Characters                                      # Characters
    if not (12 <= len(s) <= 14):
        report Length                                          # Length
    if not (is_upper(s[..3]) and is_digits(s[3..len(s) - 1])):
        report Structure                                       # Structure
    accept
```

## Notes

- Any three upper-case letters are accepted as the prefix, not only `GHA`.
- Lower-case letters and non-ASCII characters are `Characters`.

## Helpers

The shared helpers this algorithm uses, with the same names and meaning as in the reference
implementation.

### strip_separators

`strip_separators(value) -> string`

The value with every space (U+0020), full stop `.`, hyphen-minus `-` and solidus `/` removed. Every
other character, including other whitespace and non-ASCII characters, is kept in order.

```text
function strip_separators(value):
    out = ""
    for each character c of value:
        if c is not one of ' ', '.', '-', '/':
            out = out + c
    return out
```

### is_digits

`is_digits(s) -> boolean`

True when `s` is non-empty and every character is an ASCII digit `0`-`9`.

```text
function is_digits(s):
    return len(s) > 0 and every character of s is in '0'..'9'
```

### is_upper

`is_upper(s) -> boolean`

True when `s` is non-empty and every character is an ASCII upper-case letter `A`-`Z`.

```text
function is_upper(s):
    return len(s) > 0 and every character of s is in 'A'..'Z'
```

### is_upper_alnum

`is_upper_alnum(s) -> boolean`

True when `s` is non-empty and every character is an ASCII digit or an ASCII upper-case letter.

```text
function is_upper_alnum(s):
    return len(s) > 0 and every character of s is in '0'..'9' or 'A'..'Z'
```

## Source

The reference implementation is section `ghana-card-personal-identification-number` of `generator/defs/ghana-card-personal-identification-number/defs/rust.rs` in the Rust
generator, emitted as the crate [`ghana-card-personal-identification-number`](https://github.com/publicprojects-io/ghana-card-personal-identification-number/tree/main/implementations/rust).
