using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Category> Categories { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>()
                .HasOne(p => p.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(p => p.CategoryId);

            // Seed Categories
            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Lave-linge", Description = "Machines à laver performantes", Icon = "local_laundry_service" },
                new Category { Id = 2, Name = "Lave-vaisselle", Description = "Lave-vaisselle économes", Icon = "dishwasher" },
                new Category { Id = 3, Name = "PC & Portables", Description = "Ordinateurs haute performance", Icon = "laptop" },
                new Category { Id = 4, Name = "Smartphones", Description = "Derniers modèles mobiles", Icon = "smartphone" },
                new Category { Id = 5, Name = "Téléviseurs", Description = "Écrans 4K et OLED", Icon = "tv" }
            );

            // Seed Admin User (password: admin123 - hash will be simplified for this exercise)
            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Username = "admin", PasswordHash = "admin123", Email = "admin@electroyassine.com", Role = "Admin" },
                new User { Id = 2, Username = "user", PasswordHash = "user123", Email = "user@example.com", Role = "User" }
            );
        }
    }
}
