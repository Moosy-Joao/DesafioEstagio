using Microsoft.AspNetCore.Mvc;
using TesteEstagio.Application.Interfaces;

namespace TesteEstagio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TotaisController : ControllerBase
{
    private readonly ITotaisService _service;

    public TotaisController(ITotaisService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> ObterTotais()
    {
        var resultado = await _service.ObterTotaisAsync();

        return Ok(resultado);
    }
}