using ControlePessoas.Domain.Entities;
using ControlePessoas.Domain.Interfaces;
using ControlePessoas.Infra.Data.Context;
using ControlePessoas.Infra.Data.Interceptors;
using ControlePessoas.Infra.Data.Repository;
using ControlePessoas.Infra.Data.Seed;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace ControlePessoas.WebApi
{

    public static class Setup
    {

        public static IServiceCollection AddCustomDbContext(this IServiceCollection services, IConfiguration configuration)
        {

            services.AddDbContextPool<EfDbContext>(
                //(sp, optionsbuilder) =>
                //{
                //    var interceptor = sp.GetService<AuditableEntitiesInterceptor>();
                //    optionsbuilder.UseMySql(configuration["ConnectionStrings:DefaultConection"], ServerVersion.AutoDetect(configuration["ConnectionStrings:DefaultConection"]))
                //        .AddInterceptors(interceptor);
                //});
                (sp, optionsbuilder) =>
                {
                    var interceptor = sp.GetService<AuditableEntitiesInterceptor>();
                    optionsbuilder.UseSqlServer(configuration["ConnectionStrings:DefaultConection"])
                        .AddInterceptors(interceptor);
                });

            return services;
        }

        public static IServiceCollection AddCustomIdentity(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddIdentity<Usuario, IdentityRole>()
                        .AddEntityFrameworkStores<EfDbContext>().AddDefaultTokenProviders(); ;

            //CONFIGURANDO AS COMPLEXIDADE DA SENHA DOS USUARIOS
            services.Configure<IdentityOptions>(options =>
            {
                options.Password.RequiredLength = 6;
                options.Password.RequiredUniqueChars = 3;
                options.Password.RequireNonAlphanumeric = false;
                options.Password.RequireUppercase = false;
                options.Password.RequireLowercase = false;
                options.SignIn.RequireConfirmedEmail = true;
            });
            services.Configure<DataProtectionTokenProviderOptions>(opt => opt.TokenLifespan = TimeSpan.FromHours(2));
            return services;
        }

        public static IServiceCollection AddCustomAuthentication(this IServiceCollection services, IConfiguration configuration)
        {

            services.AddAuthentication(opt =>
            {
                opt.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                opt.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
             .AddJwtBearer(x =>
             {
                 x.RequireHttpsMetadata = false;
                 x.SaveToken = true;
                 x.TokenValidationParameters = new TokenValidationParameters
                 {
                     ValidateIssuerSigningKey = true,
                     IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("superSecretKey@345")),
                     ValidateIssuer = false,
                     ValidateAudience = false
                 };
             });

            return services;
        }


        public static IServiceCollection RegisterCustomServices(this IServiceCollection services, IConfiguration configuration)
        {
            //INTERCEPTOR
            services.AddSingleton<AuditableEntitiesInterceptor>();

            //SEED
            services.AddScoped<SeedUserRoleInitial>();
            //services.AddScoped<ISeedUserRoleInitial, SeedUserRoleInitial>();


            // ASP.NET HttpContext dependency
            services.AddSingleton<IHttpContextAccessor, HttpContextAccessor>();
            services.AddSingleton<IActionContextAccessor, ActionContextAccessor>();
            services.AddScoped(typeof(IBaseRepository<>), typeof(BaseRepository<>));

            // Infra - Data      
            services.AddTransient<EfDbContext>();

            services.Configure<FormOptions>(options =>
            {
                options.MultipartBodyLengthLimit = 1024 * 1024 * 100; // 100 MB
            });




            return services;
        }


        //FUNÇAO QUE INSTANCIA O SERVIÇO DE CRIAR PERFIS E USUARIOS
        public static async Task RegisterCustomSeedAsync(WebApplication app)
        {
            var scopedFactory = app.Services.GetService<IServiceScopeFactory>();
            using (var scope = scopedFactory.CreateScope())
            {
                var service = scope.ServiceProvider.GetService<SeedUserRoleInitial>();
                await service.SeedRolesAsync();
                await service.SeedUsersAsync();


            }
        }
    }



    public static class MigrationManager
    {
        public static async Task<IHost> MigrateDatabaseAsync(this IHost host)
        {
            using (var scope = host.Services.CreateScope())
            {
                using (var appContext = scope.ServiceProvider.GetRequiredService<EfDbContext>())
                {
                    try
                    {
                        //appContext.Database.Migrate();
                        await appContext.Database.MigrateAsync();
                    }
                    catch (Exception ex)
                    {
                        //Log errors or do anything you think it's need                        throw;
                    }
                }
            }

            return host;
        }
    }
}
