
using ControlePessoas.WebApi;
using Microsoft.AspNetCore.Localization;
using System.Globalization;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<IISOptions>(options =>
{
    options.ForwardClientCertificate = false;
})
.AddCustomDbContext(builder.Configuration);


//IDENTITY
builder.Services.AddCustomIdentity(builder.Configuration);

//CONTROLE DE AUTENTICACAO
builder.Services.AddCustomAuthentication(builder.Configuration);


// Add services to the container.

//builder.Services.AddControllers();

builder.Services.AddControllers().AddJsonOptions(configure =>
{
    configure.JsonSerializerOptions.AllowTrailingCommas = true;
    configure.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
    configure.JsonSerializerOptions.PropertyNamingPolicy = null;    //TODOS LETRAS DO OBJETO JSON EM CAIXA ALTA
    configure.JsonSerializerOptions.WriteIndented = true; // Opcional: para facilitar a leitura do JSON
});

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("_myAllowSpecificOrigins",
    policy =>
    {
        policy.AllowAnyOrigin();
        policy.AllowAnyMethod();
        policy.AllowAnyHeader();
    });
})
.RegisterCustomServices(builder.Configuration);

builder.Services.Configure<RequestLocalizationOptions>(
        options =>
        {
            var supportedCultures = new List<CultureInfo>
                {
                    new CultureInfo("en-US"),
                    new CultureInfo("pt-BR")
                };

            options.DefaultRequestCulture = new RequestCulture(culture: "pt-BR", uiCulture: "pt-BR");
            options.SupportedCultures = supportedCultures;
            options.SupportedUICultures = supportedCultures;
            options.RequestCultureProviders.Insert(0, new CookieRequestCultureProvider());
        });

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("_myAllowSpecificOrigins");

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

//FORCAR EXECUTAR MIGRATION AO ABRIR
await app.MigrateDatabaseAsync();

await Setup.RegisterCustomSeedAsync(app);

app.Run();
