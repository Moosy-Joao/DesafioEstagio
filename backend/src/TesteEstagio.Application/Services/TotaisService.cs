using Microsoft.EntityFrameworkCore;
using TesteEstagio.Application.DTOs.Totais;
using TesteEstagio.Application.Interfaces;
using TesteEstagio.Domain.Enums;
using TesteEstagio.Infrastructure.Data;

namespace TesteEstagio.Application.Services;

public class TotaisService : ITotaisService
{
    private readonly AppDbContext _context;

    public TotaisService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TotaisResponseDto> ObterTotaisAsync()
    {
        var pessoas = await _context.Pessoas
            .AsNoTracking()
            .Include(p => p.Transacoes)
            .OrderBy(p => p.Nome)
            .ToListAsync();

        var resultado = new TotaisResponseDto();

        foreach (var pessoa in pessoas)
        {
            var totalReceitas = pessoa.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Receita)
                .Sum(t => t.Valor);

            var totalDespesas = pessoa.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Despesa)
                .Sum(t => t.Valor);

            resultado.Pessoas.Add(new PessoaTotaisDto
            {
                Nome = pessoa.Nome,
                TotalReceitas = totalReceitas,
                TotalDespesas = totalDespesas
            });

            resultado.TotalReceitas += totalReceitas;
            resultado.TotalDespesas += totalDespesas;
        }

        return resultado;
    }
}