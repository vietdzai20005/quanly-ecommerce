import { useState, useEffect } from 'react';
import { BarChart3, Activity, Plus, Minus, Send, X, Edit2, Download } from 'lucide-react';
import Button from '../components/Common/Button';
import { fetchProducts } from '../services/productService';
import { exportInventory } from '../utils/exportUtils';

const initialInventory = [
  { id: 1, warehouse: 'Kho A', totalItems: 1250, reserved: 350, available: 900 },
  { id: 2, warehouse: 'Kho B', totalItems: 2100, reserved: 520, available: 1580 },
  { id: 3, warehouse: 'Kho C', totalItems: 890, reserved: 180, available: 710 },
];

export default function Inventory() {
  const [warehouses, setWarehouses] = useState(initialInventory);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showAddWarehouseModal, setShowAddWarehouseModal] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  const [operationType, setOperationType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [editingProductId, setEditingProductId] = useState(null);
  const [editingQuantity, setEditingQuantity] = useState('');
  const [warehouseProducts, setWarehouseProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [newWarehouse, setNewWarehouse] = useState({ warehouse: '', totalItems: 0, reserved: 0, available: 0 });
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Lấy danh sách sản phẩm từ API
  useEffect(() => {
    const loadProducts = async () => {
      setProductsLoading(true);
      try {
        const data = await fetchProducts(100, 0, '');
        const products = data?.data?.products || [];
        // Chia sản phẩm vào các kho (đơn giản: dùng index để phân luôn)
        const productsWithQty = products.map((product, index) => ({
          id: product.id,
          productName: product.title,
          category: product.category,
          quantity: Math.floor(Math.random() * (100 - 5) + 5), // số ngẫu nhiên 5-100
          sku: `SKU-${product.id.toString().padStart(5, '0')}`,
          price: product.price,
          thumbnail: product.thumbnail,
        }));
        setWarehouseProducts(productsWithQty);
      } catch (error) {
        console.log('Failed to load products:', error);
      } finally {
        setProductsLoading(false);
      }
    };
    loadProducts();
  }, []);

  // Chia sản phẩm theo kho
  const getProductsByWarehouse = (warehouseId) => {
    const itemsPerWarehouse = Math.ceil(warehouseProducts.length / 3);
    const startIdx = (warehouseId - 1) * itemsPerWarehouse;
    const endIdx = startIdx + itemsPerWarehouse;
    return warehouseProducts.slice(startIdx, endIdx);
  };

  const handleManage = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setShowModal(true);
    setActiveTab('products'); // Mặc định hiển thị danh sách sản phẩm
    setOperationType('');
    setQuantity('');
    setNotes('');
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedWarehouse(null);
    setEditingProductId(null);
  };

  const handleAction = () => {
    if (!quantity || !operationType) {
      alert('Vui lòng chọn loại và nhập số lượng');
      return;
    }
    const action = {
      warehouse: selectedWarehouse.warehouse,
      type: operationType === 'import' ? 'Nhập' : operationType === 'export' ? 'Xuất' : 'Chuyển',
      quantity,
      notes,
    };
    console.log('Action:', action);
    alert(`${action.type} ${quantity} cái từ ${action.warehouse} thành công!`);
    setOperationType('');
    setQuantity('');
    setNotes('');
  };

  const handleUpdateProductQuantity = (productId, newQuantity) => {
    console.log(`Update product ${productId} to quantity ${newQuantity}`);
    alert(`Cập nhật số lượng sản phẩm thành công!`);
    setEditingProductId(null);
  };

  const handleAddWarehouse = () => {
    if (!newWarehouse.warehouse.trim()) {
      alert('Vui lòng nhập tên kho');
      return;
    }
    
    const warehouseToAdd = {
      id: warehouses.length + 1,
      warehouse: newWarehouse.warehouse,
      totalItems: parseInt(newWarehouse.totalItems) || 0,
      reserved: parseInt(newWarehouse.reserved) || 0,
      available: parseInt(newWarehouse.available) || 0,
    };
    
    setWarehouses([...warehouses, warehouseToAdd]);
    setNewWarehouse({ warehouse: '', totalItems: 0, reserved: 0, available: 0 });
    setShowAddWarehouseModal(false);
    alert(`Thêm kho "${warehouseToAdd.warehouse}" thành công!`);
  };

  const closeAddWarehouseModal = () => {
    setShowAddWarehouseModal(false);
    setNewWarehouse({ warehouse: '', totalItems: 0, reserved: 0, available: 0 });
  };
  return (
    <>
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Quản lý Kho
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">📦 Nhập/xuất kho, điều chuyển giữa các kho</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddWarehouseModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 dark:from-indigo-500 dark:to-indigo-600 dark:hover:from-indigo-600 dark:hover:to-indigo-700"
          >
            <Plus size={20} />
            Thêm Kho Mới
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
                    exportInventory(warehouses, 'excel');
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-t-lg"
                >
                  📊 Xuất Excel
                </button>
                <button
                  onClick={() => {
                    exportInventory(warehouses, 'pdf');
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Button className="h-auto p-6 flex flex-col items-start gap-2 border-2 border-indigo-300 dark:border-indigo-800/50 bg-white dark:bg-indigo-950/30 text-left hover:bg-indigo-100 dark:hover:bg-indigo-900/50">
          <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={28} />
          <p className="font-bold text-slate-900 dark:text-white">Tổng tồn kho</p>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">4,240</p>
        </Button>
        <Button className="h-auto p-6 flex flex-col items-start gap-2 border-2 border-yellow-300 dark:border-yellow-800/50 bg-white dark:bg-yellow-950/30 text-left hover:bg-yellow-100 dark:hover:bg-yellow-900/50">
          <Activity className="text-yellow-600 dark:text-yellow-400" size={28} />
          <p className="font-bold text-slate-900 dark:text-white">Đang đặt trữ</p>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">1,050</p>
        </Button>
        <Button className="h-auto p-6 flex flex-col items-start gap-2 border-2 border-green-300 dark:border-green-800/50 bg-white dark:bg-green-950/30 text-left hover:bg-green-100 dark:hover:bg-green-900/50">
          <BarChart3 className="text-green-600 dark:text-green-400" size={28} />
          <p className="font-bold text-slate-900 dark:text-white">Khả dụng</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">3,190</p>
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-b border-slate-300 dark:border-slate-700">
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Kho</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Tổng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Đang đặt trữ</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Khả dụng</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {warehouses.map((inv) => (
                <tr key={inv.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-indigo-50/50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-900 dark:text-white">{inv.warehouse}</td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-bold">{inv.totalItems}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg font-bold">{inv.reserved}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-bold">{inv.available}</span>
                  </td>
                  <td className="px-6 py-5">
                    <Button size="sm" variant="secondary" onClick={() => handleManage(inv)}>Quản lý</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Warehouse Management Modal */}
    {showModal && selectedWarehouse && (
      <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              🏭 {selectedWarehouse.warehouse}
            </h2>
            <button
              onClick={closeModal}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-200 dark:border-slate-700 px-6">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'products'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📦 Sản phẩm ({getProductsByWarehouse(selectedWarehouse.id)?.length || 0})
            </button>
            <button
              onClick={() => setActiveTab('operations')}
              className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'operations'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ⚙️ Hành động
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-700">
                        <th className="px-4 py-3 text-left font-bold text-slate-900 dark:text-white">Sản phẩm</th>
                        <th className="px-4 py-3 text-left font-bold text-slate-900 dark:text-white">Danh mục</th>
                        <th className="px-4 py-3 text-center font-bold text-slate-900 dark:text-white">SKU</th>
                        <th className="px-4 py-3 text-center font-bold text-slate-900 dark:text-white">Số lượng</th>
                        <th className="px-4 py-3 text-right font-bold text-slate-900 dark:text-white">Đơn giá</th>
                        <th className="px-4 py-3 text-center font-bold text-slate-900 dark:text-white">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getProductsByWarehouse(selectedWarehouse.id)?.map((product) => (
                        <tr key={product.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {product.thumbnail && (
                                <img 
                                  src={product.thumbnail} 
                                  alt={product.productName}
                                  className="w-8 h-8 rounded object-cover"
                                />
                              )}
                              <span className="text-slate-900 dark:text-white font-medium">{product.productName}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-400 text-xs">{product.sku}</td>
                          <td className="px-4 py-3 text-center">
                            {editingProductId === product.id ? (
                              <input
                                type="number"
                                value={editingQuantity}
                                onChange={(e) => setEditingQuantity(e.target.value)}
                                className="w-16 px-2 py-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded text-center"
                                autoFocus
                              />
                            ) : (
                              <span className="font-bold text-slate-900 dark:text-white">{product.quantity}</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900 dark:text-white">
                            ${product.price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {editingProductId === product.id ? (
                              <button
                                onClick={() => handleUpdateProductQuantity(product.id, editingQuantity)}
                                className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-xs font-semibold"
                              >
                                ✓
                              </button>
                            ) : (
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => {
                                    setEditingProductId(product.id);
                                    setEditingQuantity(product.quantity);
                                  }}
                                  className="p-1 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded text-blue-600 dark:text-blue-400"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  onClick={() => console.log('Delete product:', product.id)}
                                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-600 dark:text-red-400"
                                >
                                  🗑️
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Operations Tab */}
            {activeTab === 'operations' && (
              <div className="space-y-6">
                {/* Current Status */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">📊 Trạng thái hiện tại:</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg text-center">
                      <p className="text-xs text-slate-600 dark:text-slate-400">Tổng</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{selectedWarehouse.totalItems}</p>
                    </div>
                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-center">
                      <p className="text-xs text-yellow-600 dark:text-yellow-400">Đặt trữ</p>
                      <p className="text-lg font-bold text-yellow-700 dark:text-yellow-400">{selectedWarehouse.reserved}</p>
                    </div>
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg text-center">
                      <p className="text-xs text-green-600 dark:text-green-400">Khả dụng</p>
                      <p className="text-lg font-bold text-green-700 dark:text-green-400">{selectedWarehouse.available}</p>
                    </div>
                  </div>
                </div>

                {/* Action Type Selection */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">📋 Chọn hành động:</p>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setOperationType('import')}
                      className={`p-3 rounded-lg font-semibold transition-all ${
                        operationType === 'import'
                          ? 'bg-green-600 text-white'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                      }`}
                    >
                      <Plus size={18} className="mx-auto mb-1" />
                      Nhập
                    </button>
                    <button
                      onClick={() => setOperationType('export')}
                      className={`p-3 rounded-lg font-semibold transition-all ${
                        operationType === 'export'
                          ? 'bg-red-600 text-white'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
                      }`}
                    >
                      <Minus size={18} className="mx-auto mb-1" />
                      Xuất
                    </button>
                    <button
                      onClick={() => setOperationType('transfer')}
                      className={`p-3 rounded-lg font-semibold transition-all ${
                        operationType === 'transfer'
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50'
                      }`}
                    >
                      <Send size={18} className="mx-auto mb-1" />
                      Chuyển
                    </button>
                  </div>
                </div>

                {/* Quantity Input */}
                {(operationType === 'import' || operationType === 'export' || operationType === 'transfer') && (
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">📦 Số lượng:</label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Nhập số lượng"
                      min="1"
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}

                {/* Notes */}
                {(operationType === 'import' || operationType === 'export' || operationType === 'transfer') && (
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">📝 Ghi chú:</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="(Tùy chọn)"
                      rows="2"
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-700">
              <button
                onClick={closeModal}
                className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Đóng
              </button>
              {(operationType === 'import' || operationType === 'export' || operationType === 'transfer') && (
                <button
                  onClick={handleAction}
                  disabled={!operationType || !quantity}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-400 text-white font-semibold rounded-xl transition-all"
                >
                  ✓ Xác nhận
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Add Warehouse Modal */}
    {showAddWarehouseModal && (
      <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              ➕ Thêm Kho Mới
            </h2>
            <button
              onClick={closeAddWarehouseModal}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-4">
            {/* Warehouse Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tên Kho</label>
              <input
                type="text"
                value={newWarehouse.warehouse}
                onChange={(e) => setNewWarehouse({ ...newWarehouse, warehouse: e.target.value })}
                placeholder="VD: Kho D, Kho Tây Bắc..."
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Total Items */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tổng Tồn Kho (Item)</label>
              <input
                type="number"
                value={newWarehouse.totalItems}
                onChange={(e) => setNewWarehouse({ ...newWarehouse, totalItems: e.target.value })}
                placeholder="0"
                min="0"
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Reserved Items */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Đang Đặt Trữ (Item)</label>
              <input
                type="number"
                value={newWarehouse.reserved}
                onChange={(e) => setNewWarehouse({ ...newWarehouse, reserved: e.target.value })}
                placeholder="0"
                min="0"
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Available Items */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Khả Dụng (Item)</label>
              <input
                type="number"
                value={newWarehouse.available}
                onChange={(e) => setNewWarehouse({ ...newWarehouse, available: e.target.value })}
                placeholder="0"
                min="0"
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex gap-3 p-6 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={closeAddWarehouseModal}
              className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              Hủy
            </button>
            <button
              onClick={handleAddWarehouse}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all"
            >
              ✓ Thêm Kho
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
