using backend.Models;
using backend.Services;
using Google.Cloud.Firestore;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LoansController : ControllerBase
{
    private readonly FirestoreDb _db;

    public LoansController(FirestoreDb db)
    {
        _db = db;
    }

    [HttpPost]
    public async Task<ActionResult> CreateLoan([FromBody] CreateLoanRequest req)
    {
        // Auth
        string uid;
        try
        {
            uid = await FirebaseAuthService.GetUidFromAuthHeader(Request);
        }
        catch
        {
            return Unauthorized(new { message = "Unauthorized" });
        }

        if (req.Amount <= 0) return BadRequest(new { message = "Loan amount must be greater than 0." });
        if (string.IsNullOrWhiteSpace(req.Purpose)) return BadRequest(new { message = "Loan purpose is required." });
        if (req.TermValue <= 0) return BadRequest(new { message = "Loan term must be greater than 0." });

        var unit = (req.TermUnit ?? "").Trim().ToLowerInvariant();
        if (unit != "months" && unit != "years")
            return BadRequest(new { message = "Term unit must be 'months' or 'years'." });

        var doc = new Dictionary<string, object>
        {
            ["userId"] = uid,
            ["amount"] = req.Amount,
            ["purpose"] = req.Purpose.Trim(),
            ["termValue"] = req.TermValue,
            ["termUnit"] = unit,
            ["createdAt"] = Timestamp.GetCurrentTimestamp()
        };

        var added = await _db.Collection("loans").AddAsync(doc);

        return Ok(new { id = added.Id });
    }

    [HttpGet]
    public async Task<ActionResult<List<LoanResponse>>> GetMyLoans()
    {
        // Auth
        string uid;
        try
        {
            uid = await FirebaseAuthService.GetUidFromAuthHeader(Request);
        }
        catch
        {
            return Unauthorized(new { message = "Unauthorized" });
        }

        var query = _db.Collection("loans")
            .WhereEqualTo("userId", uid)
            .OrderByDescending("createdAt");

        var snap = await query.GetSnapshotAsync();

        var results = new List<LoanResponse>();
        foreach (var doc in snap.Documents)
        {
            var amount = doc.GetValue<double>("amount"); 
            var purpose = doc.GetValue<string>("purpose");
            var termValue = doc.GetValue<long>("termValue");
            var termUnit = doc.GetValue<string>("termUnit");
            var createdAt = doc.GetValue<Timestamp>("createdAt");

           results.Add(new LoanResponse(
  doc.Id,
  amount,
  purpose,
  (int)termValue,
  termUnit,
  createdAt.ToDateTime().ToUniversalTime()
));
        }

        return Ok(results);
    }
}
