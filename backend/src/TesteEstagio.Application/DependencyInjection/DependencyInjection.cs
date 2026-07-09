using Microsoft.Extensions.DependencyInjection;
using TesteEstagio.Application.Interfaces;
using TesteEstagio.Application.Services;

namespace TesteEstagio.Application.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IPessoaService, PessoaService>();
        services.AddScoped<ITransacaoService, TransacaoService>();
        services.AddScoped<ITotaisService, TotaisService>();

        return services;
    }
}