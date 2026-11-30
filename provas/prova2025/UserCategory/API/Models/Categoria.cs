using System.ComponentModel.DataAnnotations;

public class Categoria
{
    public int CategoriaId { get; set; }
    [Required, MaxLength(100)] public string Nome { get; set; } = null!;
    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
    public List<Item> Itens { get; set; } = new();
}
