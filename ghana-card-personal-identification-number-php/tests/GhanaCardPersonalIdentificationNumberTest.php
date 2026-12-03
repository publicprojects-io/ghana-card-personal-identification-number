<?php

declare(strict_types=1);

namespace PublicProjects\GhanaCardPersonalIdentificationNumber\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use PublicProjects\GhanaCardPersonalIdentificationNumber\ErrorKind;
use PublicProjects\GhanaCardPersonalIdentificationNumber\IdentifierException;
use PublicProjects\GhanaCardPersonalIdentificationNumber\GhanaCardPersonalIdentificationNumber;

final class GhanaCardPersonalIdentificationNumberTest extends TestCase
{
    /**
     * Every worked example in spec/index.md, with its documented result (null when valid).
     *
     * @return list<array{string, ?ErrorKind}>
     */
    public static function worked(): array
    {
        return [
            ['GHA-123456789-1', null],
            ['00000000000000000000', ErrorKind::Length],
            ['0HA1234567891', ErrorKind::Structure],
            ['§HA-123456789-1', ErrorKind::Characters],
        ];
    }

    /**
     * Asserts the result of validate for one value; a null expected kind means valid.
     */
    private function expect(string $value, ?ErrorKind $expected): void
    {
        self::assertSame($expected, GhanaCardPersonalIdentificationNumber::validate($value), $value);
    }

    public function testExampleIsValidAndEveryConstructorAgrees(): void
    {
        $this->expect('GHA-123456789-1', null);
        self::assertTrue(GhanaCardPersonalIdentificationNumber::isValid('GHA-123456789-1'));
        $id = GhanaCardPersonalIdentificationNumber::parse('GHA-123456789-1');
        self::assertSame(GhanaCardPersonalIdentificationNumber::compact('GHA-123456789-1'), $id->value());
        self::assertSame('GHA1234567891', $id->value());
        self::assertSame($id->value(), (string) $id);
        $again = GhanaCardPersonalIdentificationNumber::tryParse('GHA-123456789-1');
        self::assertNotNull($again);
        self::assertTrue($id->equals($again));
        self::assertTrue($id->equals(GhanaCardPersonalIdentificationNumber::parse(GhanaCardPersonalIdentificationNumber::compact('GHA-123456789-1'))));
        self::assertFalse($id->equals($id->value()));
        self::assertSame('"GHA1234567891"', json_encode($id, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    #[DataProvider('worked')]
    public function testWorkedExamples(string $value, ?ErrorKind $expected): void
    {
        $this->expect($value, $expected);
        self::assertSame($expected === null, GhanaCardPersonalIdentificationNumber::isValid($value));
        if ($expected === null) {
            self::assertSame(GhanaCardPersonalIdentificationNumber::compact($value), GhanaCardPersonalIdentificationNumber::parse($value)->value());
        } else {
            try {
                GhanaCardPersonalIdentificationNumber::parse($value);
                self::fail('parse accepted an invalid value');
            } catch (IdentifierException $e) {
                self::assertSame($expected, $e->kind());
            }
            self::assertNull(GhanaCardPersonalIdentificationNumber::tryParse($value));
        }
    }

    #[DataProvider('worked')]
    public function testCompactIsIdempotent(string $value, ?ErrorKind $expected): void
    {
        $once = GhanaCardPersonalIdentificationNumber::compact($value);
        self::assertSame($once, GhanaCardPersonalIdentificationNumber::compact($once));
        $this->expect($once, $expected);
    }

    public function testValidationIsTotal(): void
    {
        $chars = preg_split('//u', 'GHA-123456789-1', -1, PREG_SPLIT_NO_EMPTY);
        self::assertIsArray($chars);
        $n = count($chars);
        $values = [];
        for ($i = 0; $i < $n; $i++) {
            foreach (['é', '€', '𝟘', "\0", 'a', 'Z', '-', ' '] as $replacement) {
                $copy = $chars;
                $copy[$i] = $replacement;
                $values[] = implode('', $copy);
            }
        }
        for ($i = 0; $i + 1 < $n; $i++) {
            foreach (['é', 'ß', 'Ñ', '𝟘'] as $replacement) {
                $values[] = implode('', array_slice($chars, 0, $i)) . $replacement . implode('', array_slice($chars, $i + 2));
            }
        }
        for ($k = 0; $k < 40; $k++) {
            foreach (['0', '9', 'A', 'é', '€', '§'] as $c) {
                $values[] = str_repeat($c, $k);
            }
        }
        // Invalid UTF-8 is a PHP string too.
        $values[] = "\xff\xfe";
        foreach ($values as $value) {
            $result = GhanaCardPersonalIdentificationNumber::validate($value);
            self::assertSame($result === null, GhanaCardPersonalIdentificationNumber::isValid($value));
            $once = GhanaCardPersonalIdentificationNumber::compact($value);
            self::assertSame($once, GhanaCardPersonalIdentificationNumber::compact($once));
            self::assertSame($result, GhanaCardPersonalIdentificationNumber::validate($once));
        }
    }

    public function testErrorsNameTheRuleAndNeverEchoTheInput(): void
    {
        $this->expect('§HA-123456789-1', ErrorKind::Characters);
        try {
            GhanaCardPersonalIdentificationNumber::parse('§HA-123456789-1');
            self::fail('parse accepted an invalid value');
        } catch (IdentifierException $e) {
            self::assertSame(ErrorKind::Characters, $e->kind());
            self::assertSame(ErrorKind::Characters->description(), $e->getMessage());
            self::assertStringNotContainsString('§', $e->getMessage());
        }
        self::assertSame('the check digit or check letter does not match', ErrorKind::Checksum->description());
        self::assertSame(
            [ErrorKind::Characters, ErrorKind::Length, ErrorKind::Checksum, ErrorKind::Date, ErrorKind::Structure],
            ErrorKind::cases(),
        );
        foreach (ErrorKind::cases() as $kind) {
            self::assertSame($kind->name, $kind->value);
        }
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    public function testCoversWorkedCases(): void
    {
        $this->expect('00000000000000000000', ErrorKind::Length);
        $this->expect('0HA1234567891', ErrorKind::Structure);
    }
}
