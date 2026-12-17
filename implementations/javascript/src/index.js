/**
 * # Ghana Card Personal Identification Number (PIN) — Ghana
 *
 * Validate the Ghana Card Personal Identification Number (PIN) of Ghana (Ghana Card Personal
 * Identification Number (PIN)).
 *
 * A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final
 * check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine
 * or ten), and the National Identification Authority does not publish the check-character
 * algorithm, so check the prefix and shape, not the checksum.
 *
 * **Where to find it:** Printed on the Ghana Card issued by the National Identification Authority
 * (NIA); it is also the personal tax number (TIN) used by the Ghana Revenue Authority.
 *
 * | | |
 * |---|---|
 * | Country | Ghana (Ghana), ISO 3166 code `GH` |
 * | Identifier | Ghana Card Personal Identification Number (PIN) |
 * | Native name | Ghana Card Personal Identification Number (PIN) |
 * | Check digit | none published; format rules only |
 *
 * ## Format
 *
 * A three-letter prefix (GHA for citizens), a hyphen, a run of digits and a hyphen before a final
 * check character (GHA-123456789-1). Sources disagree on the length of the digit run (eight, nine
 * or ten), and the National Identification Authority does not publish the check-character
 * algorithm, so check the prefix and shape, not the checksum.
 *
 * ## Validation rules
 *
 * Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check
 * character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not
 * published, so the prefix and the shape are checked, not the checksum.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```js
 * import { validate, GhanaCardPersonalIdentificationNumber } from "@publicprojects/ghana-card-personal-identification-number-with-javascript";
 *
 * validate("GHA-123456789-1"); // { valid: true }
 * GhanaCardPersonalIdentificationNumber.parse("GHA-123456789-1").value; // "GHA1234567891"
 * ```
 *
 * This package is the JavaScript twin of the Rust crate
 * `ghana-card-personal-identification-number`: same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @module
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: never reported by this identifier.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: reported for a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 *
 * @typedef {"Characters" | "Length" | "Checksum" | "Date" | "Structure"} ErrorKind
 */

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 *
 * @typedef {{ readonly valid: true } | { readonly valid: false; readonly error: ErrorKind }} ValidationResult
 */

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```js
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 *
 * @type {Readonly<Record<ErrorKind, string>>}
 */
export const ERROR_MESSAGES = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * Thrown by {@link GhanaCardPersonalIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```js
 * try {
 *     GhanaCardPersonalIdentificationNumber.parse("§HA-123456789-1");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /**
     * @param {ErrorKind} kind - The rule the value broke.
     */
    constructor(kind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        /**
         * The rule the value broke.
         *
         * @readonly
         * @type {ErrorKind}
         */
        this.kind = kind;
    }
}

/**
 * The one valid result, shared because it carries no data.
 *
 * @type {ValidationResult}
 */
const VALID = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @param {unknown} value - The argument to check.
 * @param {string} name - The function name, for the error message.
 * @returns {string} The value, now known to be a string.
 * @throws {TypeError} when `value` is not a string.
 */
function requireString(value, name) {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a Ghana Card Personal Identification Number (PIN) (Ghana).
 *
 * Three upper-case letters (GHA for a citizen), a run of eight to ten digits, and a final check
 * character, usually written with hyphens (GHA-123456789-1). The check-character algorithm is not
 * published, so the prefix and the shape are checked, not the checksum.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 *
 * @example
 * ```js
 * validate("GHA-123456789-1"); // { valid: true }
 * validate("§HA-123456789-1"); // { valid: false, error: "Characters" }
 * ```
 *
 * @param {string} value - The identifier as typed or stored, with or without separators.
 * @returns {ValidationResult} `{ valid: true }`, or `{ valid: false, error }` naming the first
 *   rule broken. A valid value is well formed; it is not proof that the identifier was issued.
 * @throws {TypeError} when `value` is not a string.
 */
export function validate(value) {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @example
 * ```js
 * isValid("GHA-123456789-1"); // true
 * isValid(""); // false
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {boolean} Whether the identifier is well formed.
 * @throws {TypeError} when `value` is not a string.
 */
export function isValid(value) {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link GhanaCardPersonalIdentificationNumber} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @example
 * ```js
 * compact("GHA-123456789-1"); // "GHA1234567891"
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {string} The compact form.
 * @throws {TypeError} when `value` is not a string.
 */
export function compact(value) {
    return compactUnchecked(requireString(value, "compact"));
}

/** Proves that a call to the {@link GhanaCardPersonalIdentificationNumber} constructor comes from this module. */
const CONSTRUCT = Symbol("GhanaCardPersonalIdentificationNumber");

/**
 * A Ghana Card Personal Identification Number (PIN) (Ghana) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link GhanaCardPersonalIdentificationNumber.parse} and
 * {@link GhanaCardPersonalIdentificationNumber.tryParse}, and both validate first, so holding a `GhanaCardPersonalIdentificationNumber` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```js
 * const id = GhanaCardPersonalIdentificationNumber.parse("GHA-123456789-1");
 * id.value; // "GHA1234567891"
 * String(id); // "GHA1234567891"
 * JSON.stringify({ id }); // "{\"id\":\"GHA1234567891\"}"
 * ```
 */
export class GhanaCardPersonalIdentificationNumber {
    /** @type {string} */
    #value;

    /**
     * Private: use {@link GhanaCardPersonalIdentificationNumber.parse} or {@link GhanaCardPersonalIdentificationNumber.tryParse}.
     *
     * @private
     * @param {symbol} token - The module's private construction token.
     * @param {string} value - The compact form of a valid identifier.
     * @throws {TypeError} when called from outside this module.
     */
    constructor(token, value) {
        if (token !== CONSTRUCT) {
            throw new TypeError("GhanaCardPersonalIdentificationNumber: use GhanaCardPersonalIdentificationNumber.parse or GhanaCardPersonalIdentificationNumber.tryParse");
        }
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @example
     * ```js
     * GhanaCardPersonalIdentificationNumber.parse("GHA-123456789-1").value; // "GHA1234567891"
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {GhanaCardPersonalIdentificationNumber} The validated identifier.
     * @throws {IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws {TypeError} when `value` is not a string.
     */
    static parse(value) {
        const normalized = compactUnchecked(requireString(value, "GhanaCardPersonalIdentificationNumber.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new GhanaCardPersonalIdentificationNumber(CONSTRUCT, normalized);
    }

    /**
     * Like {@link GhanaCardPersonalIdentificationNumber.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @example
     * ```js
     * GhanaCardPersonalIdentificationNumber.tryParse("§HA-123456789-1"); // undefined
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {GhanaCardPersonalIdentificationNumber | undefined} The validated identifier, or `undefined` when it is invalid.
     * @throws {TypeError} when `value` is not a string.
     */
    static tryParse(value) {
        const normalized = compactUnchecked(requireString(value, "GhanaCardPersonalIdentificationNumber.tryParse"));
        return validateCompact(normalized) === null ? new GhanaCardPersonalIdentificationNumber(CONSTRUCT, normalized) : undefined;
    }

    /**
     * The identifier in its {@link compact} form.
     *
     * @returns {string}
     */
    get value() {
        return this.#value;
    }

    /**
     * True when both hold the same identifier (compared in {@link compact} form).
     *
     * @param {unknown} other - The identifier to compare with.
     * @returns {boolean}
     */
    equals(other) {
        return other instanceof GhanaCardPersonalIdentificationNumber && this.#value === other.#value;
    }

    /**
     * The {@link compact} form, without separators.
     *
     * @returns {string}
     */
    toString() {
        return this.#value;
    }

    /**
     * The {@link compact} form, so `JSON.stringify` writes the identifier as a string.
     *
     * @returns {string}
     */
    toJSON() {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

/**
 * The scheme's rules, applied in order to the compact form: the first rule broken, or `null`
 * when every rule passes. Returns exactly what the Rust crate's `validate_compact` returns.
 *
 * @param {string} s
 * @returns {ErrorKind | null}
 */
function validateCompact(s) {
    // Only digits and upper-case letters may appear once the hyphens are removed.
    if (!isUpperAlnum(s)) return "Characters";
    // Three letters + 8 to 10 digits + one check character gives 12 to 14 characters.
    if (!(s.length >= 12 && s.length <= 14)) return "Length";
    // Positions 0-2 are the country prefix (letters) and everything up to the last character
    // is digits. The final character is left unchecked because its algorithm is unpublished.
    return isUpper(s.slice(0, 3)) && isDigits(s.slice(3, s.length - 1)) ? null : "Structure";
}

/**
 * Separators removed; see the exported `compact`.
 *
 * @param {string} value
 * @returns {string}
 */
function compactUnchecked(value) {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no dependencies.

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param {string} value
 * @returns {string}
 */
function stripSeparators(value) {
    return value.replace(/[ .\-/]/g, "");
}

/**
 * True when `s` is non-empty and every character is an ASCII digit.
 *
 * @param {string} s
 * @returns {boolean}
 */
function isDigits(s) {
    return /^[0-9]+$/.test(s);
}

/**
 * True when `s` is non-empty and every character is an ASCII upper-case letter.
 *
 * @param {string} s
 * @returns {boolean}
 */
function isUpper(s) {
    return /^[A-Z]+$/.test(s);
}

/**
 * True when `s` is non-empty and every character is an ASCII digit or upper-case letter.
 *
 * @param {string} s
 * @returns {boolean}
 */
function isUpperAlnum(s) {
    return /^[0-9A-Z]+$/.test(s);
}
