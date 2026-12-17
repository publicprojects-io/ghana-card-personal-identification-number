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
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/** The result of {@link validate}: valid, or invalid with the first rule broken. */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. It never contains any part of the input.
 */
export declare const ERROR_MESSAGES: {
    readonly Characters: "characters that cannot appear in this identifier";
    readonly Length: "the wrong number of characters";
    readonly Checksum: "the check digit or check letter does not match";
    readonly Date: "an embedded date that is not a real calendar date";
    readonly Structure: "a structural rule of the scheme is broken";
};

/**
 * Thrown by {@link GhanaCardPersonalIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 */
export declare class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;
    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind);
}

/**
 * Validates a Ghana Card Personal Identification Number (PIN) (Ghana): `{ valid: true }`, or
 * `{ valid: false, error }` naming the first rule broken.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("GHA-123456789-1"); // { valid: true }
 * validate("§HA-123456789-1"); // { valid: false, error: "Characters" }
 * ```
 */
export declare function validate(value: string): ValidationResult;

/**
 * True when {@link validate} accepts the identifier.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 */
export declare function isValid(value: string): boolean;

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("GHA-123456789-1"); // "GHA1234567891"
 * ```
 */
export declare function compact(value: string): string;

/**
 * A Ghana Card Personal Identification Number (PIN) (Ghana) that has passed {@link validate}, held in its
 * {@link compact} form. Make one with {@link GhanaCardPersonalIdentificationNumber.parse} or {@link GhanaCardPersonalIdentificationNumber.tryParse}.
 */
export declare class GhanaCardPersonalIdentificationNumber {
    #private;
    private constructor();
    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @throws {@link IdentifierError} naming the first rule broken.
     * @throws TypeError when `value` is not a string.
     */
    static parse(value: string): GhanaCardPersonalIdentificationNumber;
    /**
     * Like {@link GhanaCardPersonalIdentificationNumber.parse}, but returns `undefined` instead of throwing for an
     * invalid value.
     *
     * @throws TypeError when `value` is not a string.
     */
    static tryParse(value: string): GhanaCardPersonalIdentificationNumber | undefined;
    /** The identifier in its {@link compact} form. */
    get value(): string;
    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean;
    /** The {@link compact} form, without separators. */
    toString(): string;
    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string;
}
