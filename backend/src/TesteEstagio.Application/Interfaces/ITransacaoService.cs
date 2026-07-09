using TesteEstagio.Application.DTOs.Transacao;

namespace TesteEstagio.Application.Interfaces;

public interface ITransacaoService
{
    Task<IEnumerable<TransacaoResponseDto>> ListarAsync();

    Task<TransacaoResponseDto> CriarAsync(CreateTransacaoDto dto);
}