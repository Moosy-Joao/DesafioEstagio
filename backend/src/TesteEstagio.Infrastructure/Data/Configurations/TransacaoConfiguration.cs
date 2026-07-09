using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TesteEstagio.Domain.Entities;

namespace TesteEstagio.Infrastructure.Data.Configurations;

public class TransacaoConfiguration : IEntityTypeConfiguration<Transacao>
{
    public void Configure(EntityTypeBuilder<Transacao> builder)
    {
        builder.ToTable("Transacoes");

        builder.HasKey(t => t.Id);

        builder.Property(t => t.Descricao)
               .IsRequired()
               .HasMaxLength(250);

        builder.Property(t => t.Valor)
               .HasPrecision(18, 2);

        builder.Property(t => t.Tipo)
               .IsRequired();

        builder.Property(t => t.PessoaId)
               .IsRequired();
    }
}