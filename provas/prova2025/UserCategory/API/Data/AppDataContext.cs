
using Microsoft.EntityFrameworkCore;

public class AppDataContext : DbContext
{
    public DbSet<Usuario> Usuarios { get; set; } = null!;
    public DbSet<Categoria> Categorias { get; set; } = null!;
    public DbSet<Item> Itens { get; set; } = null!;
    public DbSet<Comentario> Comentarios { get; set; } = null!;

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=projeto_comentarios.db");
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Usuário
        modelBuilder.Entity<Usuario>()
            .ToTable("Usuarios");

        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Usuario>()
            .Property(u => u.CriadoEm)
            .HasDefaultValueSql("datetime('now', 'localtime')");

        // Categoria
        modelBuilder.Entity<Categoria>()
            .ToTable("Categorias");

        modelBuilder.Entity<Categoria>()
            .Property(c => c.CriadoEm)
            .HasDefaultValueSql("datetime('now', 'localtime')");

        // Item
        modelBuilder.Entity<Item>()
            .ToTable("Itens");

        modelBuilder.Entity<Item>()
            .Property(i => i.CriadoEm)
            .HasDefaultValueSql("datetime('now', 'localtime')");

        // Categoria possui vários itens (1-N)
        modelBuilder.Entity<Categoria>()
            .HasMany(c => c.Itens)
            .WithOne(i => i.Categoria)
            .HasForeignKey(i => i.CategoriaId)
            .OnDelete(DeleteBehavior.Restrict);

        // Comentário
        modelBuilder.Entity<Comentario>()
            .ToTable("Comentarios");

        modelBuilder.Entity<Comentario>()
            .Property(c => c.Data)
            .HasDefaultValueSql("datetime('now', 'localtime')");

        // Item possui vários comentários (1-N)
        modelBuilder.Entity<Item>()
            .HasMany(i => i.Comentarios)
            .WithOne(c => c.Item)
            .HasForeignKey(c => c.ItemId)
            .OnDelete(DeleteBehavior.Cascade);

        // Usuário possui vários comentários (1-N)
        modelBuilder.Entity<Usuario>()
            .HasMany(u => u.Comentarios)
            .WithOne(c => c.Usuario)
            .HasForeignKey(c => c.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
