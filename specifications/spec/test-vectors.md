---
title: "Test vectors: Ghana Card Personal Identification Number (PIN) (Ghana)"
identifier: ghana-card-personal-identification-number
version: 0.1.0
status: accepted
---

# Test vectors: Ghana Card Personal Identification Number (PIN) (Ghana)

Every row is a test that an implementation MUST pass ([REQ-30](requirements.md#req-30),
[REQ-31](requirements.md#req-31)). The same vectors are in
[test-vectors.json](../test-vectors.json). Each comes from the reference implementation's
documentation and tests and is checked against it. Inputs are shown in backticks;
"(empty string)" is the empty string, and `\|` stands for a vertical bar.

## Worked examples

`Expected` is `Ok` (valid) or the error kind `validate(input)` reports. `Compact form` is
`compact(input)`.

| ID | Input | Expected | Compact form |
|---|---|---|---|
| <a id="tv-1"></a>TV-1 | `GHA-123456789-1` | `Ok` | `GHA1234567891` |
| <a id="tv-2"></a>TV-2 | `00000000000000000000` | `Length` | `00000000000000000000` |
| <a id="tv-3"></a>TV-3 | `0HA1234567891` | `Structure` | `0HA1234567891` |
| <a id="tv-4"></a>TV-4 | `§HA-123456789-1` | `Characters` | `§HA1234567891` |

## Compact examples

| ID | Input | `compact(input)` |
|---|---|---|
| <a id="cv-1"></a>CV-1 | `GHA-123456789-1` | `GHA1234567891` |
