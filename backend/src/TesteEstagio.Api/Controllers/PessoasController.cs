using Microsoft.AspNetCore.Mvc;
using TesteEstagio.Application.DTOs.Pessoa;
using TesteEstagio.Application.Interfaces;

namespace TesteEstagio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PessoasController : ControllerBase
{
    private readonly IPessoaService _service;

    public PessoasController(IPessoaService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var pessoas = await _service.ListarAsync();

        return Ok(pessoas);
    }

    [HttpPost]
    public async Task<IActionResult> Criar(CreatePessoaDto dto)
    {
        var pessoa = await _service.CriarAsync(dto);

        return CreatedAtAction(nameof(Listar), new { id = pessoa.Id }, pessoa);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Excluir(int id)
    {
        await _service.ExcluirAsync(id);

        return NoContent();
    }
}