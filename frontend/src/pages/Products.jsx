import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Plus, Edit2, Trash2, X, Filter, Download } from 'lucide-react';
import Button from '../components/Common/Button';
import SkeletonLoader from '../components/Common/SkeletonLoader';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import { fetchProducts } from '../services/productService';
import { exportProducts } from '../utils/exportUtils';

const WAREHOUSES = [
  { id: 1, name: 'Kho A' },
  { id: 2, name: 'Kho B' },
  { id: 3, name: 'Kho C' },
];

export default function Products() {
  const [limit, setLimit] = useState(20);
  const [skip, setSkip] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    stock: '',
    description: '',
    thumbnail: '',
  });
  const debouncedSearch = useDebounce(searchTerm, 300);

  const { data, loading, error } = useFetch(
    () => fetchProducts(limit, skip, debouncedSearch),
    [limit, skip, debouncedSearch]
  );

  // Get warehouse for a product based on its ID
  const getProductWarehouse = (productId) => {
    const warehouseIndex = (productId % 3);
    return WAREHOUSES[warehouseIndex];
  };

  let products = data?.data?.products || [];
  
  // Filter products by warehouse if selected
  if (selectedWarehouse) {
    products = products.filter(product => {
      const warehouse = getProductWarehouse(product.id);
      return warehouse.id === parseInt(selectedWarehouse);
    });
  }

  const total = data?.data?.total || 0;
  const hasMore = data?.data?.hasMore || false;

  const currentPage = Math.floor(skip / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  const handlePrevious = () => {
    setSkip(Math.max(0, skip - limit));
  };

  const handleNext = () => {
    if (hasMore) {
      setSkip(skip + limit);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      category: '',
      price: '',
      stock: '',
      description: '',
      thumbnail: '',
    });
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      category: product.category,
      price: product.price,
      stock: product.stock,
      description: product.description || '',
      thumbnail: product.thumbnail,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      console.log('Updating product:', { ...editingProduct, ...formData });
      alert('Cập nhật sản phẩm: ' + formData.title);
    } else {
      console.log('Adding product:', formData);
      alert('Thêm sản phẩm: ' + formData.title);
    }
    closeModal();
  };

  const handleDelete = (product) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm: ' + product.title + '?')) {
      console.log('Deleting product:', product);
      alert('Đã xóa: ' + product.title);
    }
  };

  if (error) {
    return (
      <div className="p-6 bg-gradient-to-r from-red-50 dark:from-red-950/40 to-orange-50 dark:to-orange-900/20 border border-red-200 dark:border-red-800/50 rounded-xl text-red-700 dark:text-red-400 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-200 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
            <span className="text-lg">⚠️</span>
          </div>
          <div>
            <p className="font-semibold">Lỗi tải dữ liệu</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Quản lý sản phẩm
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
            🛍️ Danh sách tất cả các sản phẩm trong kho hàng. Tổng cộng: <span className="font-bold text-slate-900 dark:text-white">{total}</span> sản phẩm
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
        >
          <Plus size={20} />
          Thêm sản phẩm
        </button>
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 px-4 py-3 bg-slate-600 hover:bg-slate-700 dark:bg-slate-600 dark:hover:bg-slate-700 text-white font-semibold rounded-xl transition-all shadow-lg"
          >
            <Download size={20} />
          </button>
          {showExportMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-lg shadow-xl border border-slate-200 dark:border-slate-600 z-50">
              <button
                onClick={() => {
                  exportProducts(products, 'excel');
                  setShowExportMenu(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-t-lg"
              >
                📊 Xuất Excel
              </button>
              <button
                onClick={() => {
                  exportProducts(products, 'pdf');
                  setShowExportMenu(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-b-lg border-t border-slate-200 dark:border-slate-600"
              >
                📄 Xuất PDF
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 bg-gradient-to-r from-slate-50 dark:from-slate-800/50 to-white dark:to-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex-1 flex items-center gap-3 bg-white dark:bg-slate-700/50 rounded-xl px-5 py-3 border border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-500 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <Search size={20} className="text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="🔍 Tìm kiếm sản phẩm, danh mục..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSkip(0);
            }}
            className="bg-transparent outline-none text-sm flex-1 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
          />
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-slate-700 rounded-xl px-5 py-3 border border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-500 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all relative min-w-[200px]">
          <span className="text-slate-400 dark:text-slate-400 flex-shrink-0">📦</span>
          <select
            value={selectedWarehouse}
            onChange={(e) => {
              setSelectedWarehouse(e.target.value);
              setSkip(0);
            }}
            className="bg-transparent dark:bg-slate-700 outline-none text-sm flex-1 text-slate-900 dark:text-white cursor-pointer appearance-none pr-6"
          >
            <option value="" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Tất cả kho</option>
            {WAREHOUSES.map(warehouse => (
              <option key={warehouse.id} value={warehouse.id} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{warehouse.name}</option>
            ))}
          </select>
          <ChevronRight size={16} className="text-slate-400 dark:text-slate-400 absolute right-3 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      {loading && <SkeletonLoader />}

      {!loading && products.length > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Sản phẩm</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Danh mục</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Giá</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">📦 Vị trí kho</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tồn kho</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Đánh giá</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Trạng thái</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-12 h-12 rounded-lg object-cover shadow-sm"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {product.title.length > 30 ? product.title.substring(0, 30) + '...' : product.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">ID: {product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">${product.price}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-3 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-sm font-bold rounded-lg">
                        {getProductWarehouse(product.id).name}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-block px-3 py-1.5 text-sm font-bold rounded-lg ${
                          product.stock > 10
                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                            : product.stock > 0
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                        }`}
                      >
                        {product.stock} cái
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">⭐</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{product.rating.toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${
                          product.stock > 0
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400'
                        }`}
                      >
                        {product.stock > 0 ? '✓ Có sẵn' : '✗ Hết hàng'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400 transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product)}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400 transition-colors"
                          title="Xóa"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="p-12 text-center bg-gradient-to-br from-slate-50 dark:from-slate-800/50 to-slate-100 dark:to-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-slate-600 dark:text-slate-300 font-semibold text-lg">Không tìm thấy sản phẩm nào</p>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Thử tìm kiếm với từ khóa khác</p>
        </div>
      )}

      {/* Pagination */}
      {!loading && products.length > 0 && (
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-gradient-to-r from-slate-50 dark:from-slate-800/50 to-white dark:to-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              📄 Trang <span className="font-bold text-slate-900 dark:text-white">{currentPage}</span> của <span className="font-bold text-slate-900 dark:text-white">{totalPages}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Đang hiển thị {products.length} / {total} sản phẩm</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={handlePrevious}
              disabled={skip === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft size={18} />
              Trước
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              disabled={!hasMore}
              className="flex items-center gap-2"
            >
              Tiếp
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      )}
    </div>

    {/* Add/Edit Product Modal */}
    {showModal && (
      <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {editingProduct ? '✏️ Chỉnh sửa sản phẩm' : '➕ Thêm sản phẩm mới'}
            </h2>
            <button
              onClick={closeModal}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Modal Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Tên sản phẩm *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleFormChange}
                placeholder="Nhập tên sản phẩm"
                required
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Danh mục *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">-- Chọn danh mục --</option>
                <option value="Laptops">Laptops</option>
                <option value="Smartphones">Smartphones</option>
                <option value="Tablets">Tablets</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Giá *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleFormChange}
                  placeholder="0"
                  required
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Kho *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleFormChange}
                  placeholder="0"
                  required
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Mô tả</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                placeholder="Nhập mô tả sản phẩm"
                rows="3"
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">URL hình ảnh</label>
              <input
                type="text"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleFormChange}
                placeholder="https://..."
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {formData.thumbnail && (
              <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl">
                <img src={formData.thumbnail} alt="Preview" className="w-full h-auto rounded-lg max-h-32 object-cover" />
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all"
              >
                {editingProduct ? '💾 Cập nhật' : '➕ Thêm'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
