using backend.Controllers;

var builder = WebApplication.CreateBuilder(args);
var staticDemo = builder.Configuration.GetValue<bool>("NextAsp:StaticDemo");

builder.Services.AddControllers();

if (!staticDemo)
{
    builder.Services.AddOpenApi();
    builder.Services.AddCors(options =>
    {
        options.AddPolicy("web", policy =>
            policy.WithOrigins("http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod());
    });
    builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen();
}

var app = builder.Build();

if (staticDemo)
{
    // The host terminates TLS. Keep the public demo same-origin and Swagger disabled.
    app.UseDefaultFiles();
    app.UseStaticFiles();
    app.MapGet("/healthz", () => Results.Ok(new { status = "ok" }));
}
else
{
    app.UseSwagger();
    app.UseSwaggerUI();

    if (app.Environment.IsDevelopment())
    {
        app.MapOpenApi();
    }

    app.UseHttpsRedirection();
    app.UseCors("web");
}

app.UseAuthorization();
if (staticDemo)
{
    app.MapGet("/api/WeatherForecast", () => WeatherForecastController.CreateSample());
}
else
{
    app.MapControllers();
}
app.Run();
