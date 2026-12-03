import Foundation
import XCTest
import PublicProjectsGhanaCardPersonalIdentificationNumber

final class GhanaCardPersonalIdentificationNumberTests: XCTestCase {
    /// Every worked example in spec/index.md, with its documented result (nil when valid).
    let worked: [(String, ErrorKind?)] = [
        ("GHA-123456789-1", nil),
        ("00000000000000000000", .length),
        ("0HA1234567891", .structure),
        ("§HA-123456789-1", .characters),
    ]

    /// Asserts the result of `validate` for one value; nil means valid.
    func expect(_ value: String, _ want: ErrorKind?, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(GhanaCardPersonalIdentificationNumber.validate(value), want, "validate(\(value.debugDescription))", file: file, line: line)
    }

    /// Asserts that two strings have the same UTF-8 bytes (String == would allow canonical
    /// equivalents).
    func sameBytes(_ a: String, _ b: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(Array(a.utf8), Array(b.utf8), "\(a.debugDescription) != \(b.debugDescription)", file: file, line: line)
    }

    func testExampleIsValidAndEveryConstructorAgrees() throws {
        expect("GHA-123456789-1", nil)
        XCTAssertTrue(GhanaCardPersonalIdentificationNumber.isValid("GHA-123456789-1"))
        let id = try GhanaCardPersonalIdentificationNumber.parse("GHA-123456789-1")
        sameBytes(id.value, GhanaCardPersonalIdentificationNumber.compact("GHA-123456789-1"))
        sameBytes(id.value, "GHA1234567891")
        sameBytes(id.description, id.value)
        XCTAssertEqual(GhanaCardPersonalIdentificationNumber("GHA-123456789-1"), id)
        XCTAssertEqual(GhanaCardPersonalIdentificationNumber(id.description), id)
        XCTAssertEqual(try GhanaCardPersonalIdentificationNumber.parse(GhanaCardPersonalIdentificationNumber.compact("GHA-123456789-1")), id, "two spellings of one identifier differ")
        XCTAssertEqual(Set([id, try GhanaCardPersonalIdentificationNumber.parse(GhanaCardPersonalIdentificationNumber.compact("GHA-123456789-1"))]).count, 1)
        XCTAssertFalse(id < id)
        let data = try JSONEncoder().encode([id])
        let encoder = JSONEncoder()
        encoder.outputFormatting = .withoutEscapingSlashes
        XCTAssertEqual(String(decoding: try encoder.encode([id]), as: UTF8.self), "[\"GHA1234567891\"]")
        XCTAssertEqual(try JSONDecoder().decode([GhanaCardPersonalIdentificationNumber].self, from: data), [id])
        XCTAssertThrowsError(try JSONDecoder().decode([GhanaCardPersonalIdentificationNumber].self, from: Data("[\"§HA-123456789-1\"]".utf8)))
    }

    func testWorkedExamples() {
        for (value, want) in worked {
            expect(value, want)
            XCTAssertEqual(GhanaCardPersonalIdentificationNumber.isValid(value), want == nil, "isValid(\(value.debugDescription)) disagrees with validate")
            XCTAssertEqual(GhanaCardPersonalIdentificationNumber(value) == nil, want != nil)
            do {
                let id = try GhanaCardPersonalIdentificationNumber.parse(value)
                XCTAssertNil(want, "parse(\(value.debugDescription)) accepted")
                sameBytes(id.value, GhanaCardPersonalIdentificationNumber.compact(value))
            } catch {
                XCTAssertEqual(error as? ErrorKind, want, "parse(\(value.debugDescription)) threw \(error)")
            }
        }
    }

    func testCompactIsIdempotent() {
        for (value, want) in worked {
            let once = GhanaCardPersonalIdentificationNumber.compact(value)
            sameBytes(GhanaCardPersonalIdentificationNumber.compact(once), once)
            expect(once, want)
        }
    }

    func testValidationIsTotal() {
        let scalars = Array("GHA-123456789-1".unicodeScalars)
        let replacements: [Unicode.Scalar] = ["é", "€", "𝟘", "\u{0}", "a", "Z", "-", " ", "\u{301}"]
        for i in scalars.indices {
            for r in replacements {
                var copied = scalars
                copied[i] = r
                let value = String(String.UnicodeScalarView(copied))
                _ = GhanaCardPersonalIdentificationNumber.validate(value)
                _ = GhanaCardPersonalIdentificationNumber.compact(value)
                _ = GhanaCardPersonalIdentificationNumber(value)
            }
        }
        for i in 0..<max(scalars.count - 1, 0) {
            for r in ["é", "ß", "Ñ", "𝟘", "e\u{301}", "🇬🇧"] {
                let value = String(String.UnicodeScalarView(scalars[..<i])) + r + String(String.UnicodeScalarView(scalars[(i + 2)...]))
                _ = GhanaCardPersonalIdentificationNumber.validate(value)
            }
        }
        for n in 0..<40 {
            for c in ["0", "9", "A", "é", "€", "§"] {
                _ = GhanaCardPersonalIdentificationNumber.validate(String(repeating: c, count: n))
            }
        }
        // Swift strings are always valid Unicode; decoding invalid UTF-8 gives U+FFFD.
        _ = GhanaCardPersonalIdentificationNumber.validate(String(decoding: [0xFF, 0xFE], as: UTF8.self))
    }

    func testErrorsNameTheRuleAndNeverEchoTheInput() {
        let error = GhanaCardPersonalIdentificationNumber.validate("§HA-123456789-1")
        XCTAssertEqual(error, .characters)
        XCTAssertEqual(error?.description, "characters that cannot appear in this identifier")
        XCTAssertFalse(String(describing: error).contains("§"))
        XCTAssertEqual(ErrorKind.checksum.description, "the check digit or check letter does not match")
        XCTAssertEqual(ErrorKind.allCases.map(\.rawValue), ["Characters", "Length", "Checksum", "Date", "Structure"])
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    func testCoversWorkedCases() {
        expect("00000000000000000000", .length)
        expect("0HA1234567891", .structure)
    }
}
