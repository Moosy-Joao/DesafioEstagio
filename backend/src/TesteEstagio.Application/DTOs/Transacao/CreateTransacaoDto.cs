using System.ComponentModel.DataAnnotations;
using TesteEstagio.Domain.Enums;

namespace TesteEstagio.Application.DTOs.Transacao;

public class CreateTransacaoDto
{
    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [StringLength(250, MinimumLength = 3)]
    public string Descricao { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue,
        ErrorMessage = "O valor deve ser maior que zero.")]
    public decimal Valor { get; set; }

    [Required]
    public TipoTransacao Tipo { get; set; }

    [Range(1, int.MaxValue,
        ErrorMessage = "Pessoa inválida.")]
    public int PessoaId { get; set; }
}