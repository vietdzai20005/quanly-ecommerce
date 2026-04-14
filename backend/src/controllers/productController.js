import * as dummyJsonService from '../services/dummyJsonService.js';

// Lấy danh sách sản phẩm với phân trang và tìm kiếm
export const getProducts = async (req, res, next) => {
  try {
    const { limit = 20, skip = 0, search = '' } = req.query;

    const limitNum = Math.min(parseInt(limit) || 20, 100);
    const skipNum = Math.max(parseInt(skip) || 0, 0);

    const data = await dummyJsonService.getAllProducts(limitNum, skipNum, search);

    res.json({
      success: true,
      data: {
        products: data.products,
        total: data.total,
        limit: limitNum,
        skip: skipNum,
        hasMore: skipNum + limitNum < data.total,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Lấy chi tiết một sản phẩm
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await dummyJsonService.getProductById(id);

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export default { getProducts, getProductById };
