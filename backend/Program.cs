using FirebaseAdmin;
using Google.Apis.Auth.OAuth2;
using Google.Cloud.Firestore;

var builder = WebApplication.CreateBuilder(args);

// Controllers + Swagger (handy for manual testing)
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS for Vite
builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

// Firebase Admin init (uses GOOGLE_APPLICATION_CREDENTIALS)
FirebaseApp.Create(new AppOptions
{
    Credential = GoogleCredential.GetApplicationDefault()
});

// Firestore DB
var projectId = Environment.GetEnvironmentVariable("FIREBASE_PROJECT_ID")
               ?? throw new Exception("Missing FIREBASE_PROJECT_ID env var");
builder.Services.AddSingleton(_ => FirestoreDb.Create(projectId));

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("frontend");

app.UseHttpsRedirection();

app.MapControllers();

app.Run();
