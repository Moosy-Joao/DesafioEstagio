using TesteEstagio.Application.DTOs.Pessoa;

namespace TesteEstagio.Application.Interfaces;

public interface IPessoaService
{
    Task<IEnumerable<PessoaResponseDto>> ListarAsync();

    Task<PessoaResponseDto> CriarAsync(CreatePessoaDto dto);

    Task ExcluirAsync(int id);
}