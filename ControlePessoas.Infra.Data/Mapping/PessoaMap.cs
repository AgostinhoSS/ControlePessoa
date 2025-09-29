using ControlePessoas.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ControlePessoas.Infra.Data.Mapping
{
    public class PessoaMap : BaseMap<Pessoa>
    {
        public override void ConfigureEntity(EntityTypeBuilder<Pessoa> builder)
        {
            builder.ToTable("PESSOA");

            // Chave primária
            builder.HasKey(a => a.Id);

            // Propriedades
            builder.Property(a => a.PES_EMAIL)
                .IsRequired()
                .HasMaxLength(255);

            builder.Property(a => a.PES_NOME)
                .IsRequired();

            builder.Property(a => a.PES_NASCIMENTO)
                .IsRequired();

            builder.Property(a => a.PES_CPF)
                .IsRequired()
                .HasMaxLength(11);

            builder.Property(a => a.PES_CEP)
                .IsRequired()
                .HasMaxLength(8);
        }

    }
}
