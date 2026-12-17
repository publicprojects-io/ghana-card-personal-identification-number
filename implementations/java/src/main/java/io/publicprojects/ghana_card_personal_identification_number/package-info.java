/**
 * Validate the Ghana Card Personal Identification Number (PIN) of Ghana (Ghana Card Personal Identification Number (PIN)).
 *
 * <p>A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final
 * check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine
 * or ten), and the National Identification Authority does not publish the check-character
 * algorithm, so check the prefix and shape, not the checksum.
 *
 * <p>Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check
 * character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not
 * published, so the prefix and the shape are checked, not the checksum.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 *   <li>{@link ErrorKind#STRUCTURE}: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code ghana-card-personal-identification-number}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.ghana_card_personal_identification_number;
