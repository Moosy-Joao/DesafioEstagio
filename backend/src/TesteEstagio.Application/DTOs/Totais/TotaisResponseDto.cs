namespace TesteEstagio.Application.DTOs.Totais;

public class TotaisResponseDto
{
    public List<PessoaTotaisDto> Pessoas { get; set; } = [];

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    public decimal Saldo => TotalReceitas - TotalDespesas;
}