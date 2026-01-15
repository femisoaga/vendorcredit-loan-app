using FirebaseAdmin.Auth;

namespace backend.Services;

public static class FirebaseAuthService
{
    public static async Task<string> GetUidFromAuthHeader(HttpRequest request)
    {
        if (!request.Headers.TryGetValue("Authorization", out var authHeader))
            throw new UnauthorizedAccessException("Missing Authorization header");

        var header = authHeader.ToString();
        if (!header.StartsWith("Bearer "))
            throw new UnauthorizedAccessException("Invalid Authorization header");

        var token = header["Bearer ".Length..].Trim();
        if (string.IsNullOrWhiteSpace(token))
            throw new UnauthorizedAccessException("Missing bearer token");

        var decoded = await FirebaseAuth.DefaultInstance.VerifyIdTokenAsync(token);
        return decoded.Uid;
    }
}
