using Microsoft.EntityFrameworkCore;
using TesteEstagio.Application.DTOs.Pessoa;
using TesteEstagio.Application.Interfaces;
using TesteEstagio.Domain.Entities;
using TesteEstagio.Infrastructure.Data;
using TesteEstagio.Application.Exceptions;

namespace TesteEstagio.Application.Services;

public class PessoaService : IPessoaService
{
    private readonly AppDbContext _context;

    public PessoaService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PessoaResponseDto>> ListarAsync()
    {
        var pessoas = await _context.Pessoas
            .AsNoTracking()
            .OrderBy(p => p.Nome)
            .ToListAsync();

        return pessoas.Select(p => new PessoaResponseDto
        {
            Id = p.Id,
            Nome = p.Nome,
            Idade = p.Idade
        });
    }

    public async Task<PessoaResponseDto> CriarAsync(CreatePessoaDto dto)
    {
        var pessoa = new Pessoa
        {
            Nome = dto.Nome,
            Idade = dto.Idade
        };

        _context.Pessoas.Add(pessoa);

        await _context.SaveChangesAsync();

        return new PessoaResponseDto
        {
            Id = pessoa.Id,
            Nome = pessoa.Nome,
            Idade = pessoa.Idade
        };
    }

    public async Task ExcluirAsync(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);

        if (pessoa is null)
            throw new NotFoundException("Pessoa não encontrada.");

        _context.Pessoas.Remove(pessoa);

        await _context.SaveChangesAsync();
    }
}