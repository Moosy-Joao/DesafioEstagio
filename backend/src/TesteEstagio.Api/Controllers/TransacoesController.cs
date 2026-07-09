using Microsoft.AspNetCore.Mvc;
using TesteEstagio.Application.DTOs.Transacao;
using TesteEstagio.Application.Interfaces;

namespace TesteEstagio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransacoesController : ControllerBase
{
    private readonly ITransacaoService _service;

    public TransacoesController(ITransacaoService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var transacoes = await _service.ListarAsync();

        return Ok(transacoes);
    }

    [HttpPost]
    public async Task<IActionResult> Criar(CreateTransacaoDto dto)
    {
        var transacao = await _service.CriarAsync(dto);

        return Created(string.Empty, transacao);
    }
}