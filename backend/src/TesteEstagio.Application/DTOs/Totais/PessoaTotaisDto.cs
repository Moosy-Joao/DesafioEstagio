namespace TesteEstagio.Application.DTOs.Totais;

public class PessoaTotaisDto
{
    public string Nome { get; set; } = string.Empty;

    public decimal TotalReceitas { get; set; }

    public decimal TotalDespesas { get; set; }

    public decimal Saldo => TotalReceitas - TotalDespesas;
}