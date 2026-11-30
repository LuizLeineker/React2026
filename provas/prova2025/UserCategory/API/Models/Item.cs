using System.ComponentModel.DataAnnotations;

public class Item
{
    public int ItemId { get; set; }
    [Required, MaxLength(150)] public string Nome { get; set; } = null!;
    [MaxLength(1000)] public string Descricao { get; set; } = "";
    public int CategoriaId { get; set; }
    public Categoria? Categoria { get; set; }
    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
    public List<Comentario> Comentarios { get; set; } = new();
}
