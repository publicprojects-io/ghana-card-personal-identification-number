// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class GhanaCardPersonalIdentificationNumberReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "GHA-123456789-1";
        if (GhanaCardPersonalIdentificationNumber.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(GhanaCardPersonalIdentificationNumber.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(GhanaCardPersonalIdentificationNumberError error) => error switch
        {
                GhanaCardPersonalIdentificationNumberError.Characters => "This number contains characters that are not allowed.",
                GhanaCardPersonalIdentificationNumberError.Length => "This number has the wrong number of characters.",
                GhanaCardPersonalIdentificationNumberError.Checksum => "This number looks mistyped: its check digit does not match.",
                GhanaCardPersonalIdentificationNumberError.Date => "The date of birth in this number is not a real date.",
                GhanaCardPersonalIdentificationNumberError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = GhanaCardPersonalIdentificationNumber.Validate("\u00a7HA-123456789-1");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(GhanaCardPersonalIdentificationNumber id) => $"stored {id.Value.Length} characters";

        var id = GhanaCardPersonalIdentificationNumber.Parse("GHA-123456789-1");
        Assert.Equal("GHA1234567891", id.Value);
        Assert.Equal("stored 13 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("GHA1234567891", GhanaCardPersonalIdentificationNumber.Compact("GHA-123456789-1"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["GHA-123456789-1", "\u00a7HA-123456789-1", ""];
        var accepted = inputs.Where(GhanaCardPersonalIdentificationNumber.IsValid).ToArray();
        Assert.Equal(new[] { "GHA-123456789-1" }, accepted);

        var problems = inputs.Select(GhanaCardPersonalIdentificationNumber.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<GhanaCardPersonalIdentificationNumberException>(() => GhanaCardPersonalIdentificationNumber.Parse("\u00a7HA-123456789-1"));
        Assert.Equal(GhanaCardPersonalIdentificationNumberError.Characters, thrown.Error);
        Assert.False(GhanaCardPersonalIdentificationNumber.TryParse("\u00a7HA-123456789-1", out _));
    }
}
