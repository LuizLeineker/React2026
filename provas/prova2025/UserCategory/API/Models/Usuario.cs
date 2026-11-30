using System.ComponentModel.DataAnnotations;

public class Usuario
{
    public int UsuarioId { get; set; }
    [Required, MaxLength(120)] public string Nome { get; set; } = null!;
    [Required, EmailAddress, MaxLength(180)] public string Email { get; set; } = null!;
    [Required] public string Senha { get; set; } = null!; // armazenar hash, nunca senha em texto puro
    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
    public List<Comentario> Comentarios { get; set; } = new();
}
