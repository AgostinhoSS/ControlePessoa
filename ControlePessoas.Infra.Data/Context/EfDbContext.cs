using ControlePessoas.Domain.Entities;
using ControlePessoas.Infra.Data.Mapping;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace ControlePessoas.Infra.Data.Context
{
    public class EfDbContext : IdentityDbContext<Usuario>
    {
        public EfDbContext(DbContextOptions<EfDbContext> options) : base(options)
        { }

        public DbSet<Usuario> Usuario { get; set; }
        public DbSet<Pessoa> Pessoa { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Pessoa>(new PessoaMap().Configure);
        }
    }
}