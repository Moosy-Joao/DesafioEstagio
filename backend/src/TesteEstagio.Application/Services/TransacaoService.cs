using Microsoft.EntityFrameworkCore;
using TesteEstagio.Application.DTOs.Transacao;
using TesteEstagio.Application.Exceptions;
using TesteEstagio.Application.Interfaces;
using TesteEstagio.Domain.Entities;
using TesteEstagio.Domain.Enums;
using TesteEstagio.Infrastructure.Data;

namespace TesteEstagio.Application.Services;

public class TransacaoService : ITransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<TransacaoResponseDto>> ListarAsync()
    {
        var transacoes = await _context.Transacoes
            .AsNoTracking()
            .Include(t => t.Pessoa)
            .OrderByDescending(t => t.Id)
            .ToListAsync();

        return transacoes.Select(t => new TransacaoResponseDto
        {
            Id = t.Id,
            Descricao = t.Descricao,
            Valor = t.Valor,
            Tipo = t.Tipo,
            PessoaId = t.PessoaId,
            NomePessoa = t.Pessoa.Nome
        });
    }

    public async Task<TransacaoResponseDto> CriarAsync(CreateTransacaoDto dto)
    {
        var pessoa = await _context.Pessoas
            .FirstOrDefaultAsync(p => p.Id == dto.PessoaId);

        if (pessoa is null)
            throw new NotFoundException("Pessoa não encontrada.");

        // Regra de negócio do desafio:
        // menores de idade só podem possuir despesas.
        if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
            throw new BusinessRuleException("Pessoas menores de idade podem possuir apenas despesas.");

        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            PessoaId = dto.PessoaId
        };

        _context.Transacoes.Add(transacao);

        await _context.SaveChangesAsync();

        return new TransacaoResponseDto
        {
            Id = transacao.Id,
            Descricao = transacao.Descricao,
            Valor = transacao.Valor,
            Tipo = transacao.Tipo,
            PessoaId = transacao.PessoaId,
            NomePessoa = pessoa.Nome
        };
    }
}