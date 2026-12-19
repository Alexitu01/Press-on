using Microsoft.EntityFrameworkCore;
using Models;

namespace Repositories;

public class ProductRepository(AppDbContext _appDbContext)
{
    public async Task<List<Product>> GetAllProducts()
    {
        var list = await _appDbContext.Products.ToListAsync();
        return list;
    }

    public Product GetProductFromId(int product_id)
    {
        var product = _appDbContext.Products.Where(p => p.Id == product_id).FirstOrDefault();
        if (product == null)
        {
            throw new Exception("User with id: " + product_id + " does not exist");
        }
        else
        {
            return product;
        }
    }
}