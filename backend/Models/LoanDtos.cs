namespace backend.Models;

public record CreateLoanRequest(
    double Amount,   
    string Purpose,
    int TermValue,
    string TermUnit
);

public record LoanResponse(
    string Id,
    double Amount, 
    string Purpose,
    int TermValue,
    string TermUnit,
    DateTime CreatedAtUtc
);
