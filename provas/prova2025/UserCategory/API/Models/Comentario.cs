using System.ComponentModel.DataAnnotations;

public class Comentario
{
    public int ComentarioId { get; set; }
    [Required, MaxLength(2000)] public string Texto { get; set; } = null!;
    public int ItemId { get; set; }
    public Item? Item { get; set; }
    // Relacionamento adicional necessário para identificar o autor e permitir exclusão apenas pelo autor.
    public int UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
    public DateTime Data { get; set; } = DateTime.UtcNow;
}
