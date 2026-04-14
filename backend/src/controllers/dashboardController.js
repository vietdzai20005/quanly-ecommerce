import * as dummyJsonService from '../services/dummyJsonService.js';

// Lấy thống kê dashboard
export const getDashboardStats = async (req, res, next) => {
  try {
    // Fetch dữ liệu từ DummyJSON
    const productsData = await dummyJsonService.getAllProducts(200, 0);
    const usersData = await dummyJsonService.getAllUsers(300, 0);
    const cartsData = await dummyJsonService.getAllCarts(100, 0);

    // Tính toán thống kê
    const totalProducts = productsData.total;
    const totalUsers = usersData.total;
    
    // Tính tổng giá trị kho hàng
    const totalInventoryValue = productsData.products.reduce((sum, product) => {
      return sum + (product.price * product.stock);
    }, 0);

    // Tính tổng giá trị carts
    const totalCartValue = cartsData.carts.reduce((sum, cart) => {
      return sum + cart.total;
    }, 0);

    // Phân tích sản phẩm theo category
    const categoryStats = {};
    productsData.products.forEach((product) => {
      const category = product.category || 'uncategorized';
      if (!categoryStats[category]) {
        categoryStats[category] = 0;
      }
      categoryStats[category]++;
    });

    res.json({
      success: true,
      data: {
        totalProducts,
        totalUsers,
        totalInventoryValue: Math.round(totalInventoryValue * 100) / 100,
        totalCartValue: Math.round(totalCartValue * 100) / 100,
        categoryStats,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

export default { getDashboardStats };
