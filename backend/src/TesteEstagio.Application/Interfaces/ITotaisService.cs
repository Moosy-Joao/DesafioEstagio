using TesteEstagio.Application.DTOs.Totais;

namespace TesteEstagio.Application.Interfaces;

public interface ITotaisService
{
    Task<TotaisResponseDto> ObterTotaisAsync();
}