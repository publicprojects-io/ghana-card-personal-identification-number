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
