namespace TesteEstagio.Application.DTOs.Common;

public class ErrorResponseDto
{
    public int Status { get; init; }

    public string Error { get; init; } = string.Empty;

    public DateTime Timestamp { get; init; } = DateTime.UtcNow;
}