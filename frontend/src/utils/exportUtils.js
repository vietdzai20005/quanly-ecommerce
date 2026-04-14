import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf/dist/jspdf.umd.min.js';
import autoTable from 'jspdf-autotable';

// Export to Excel
export const exportToExcel = (data, fileName, sheetName = 'Sheet1') => {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(data);
  
  // Auto adjust column width
  const colWidths = Object.keys(data[0] || {}).map(key => ({
    wch: Math.max(key.length, 15)
  }));
  worksheet['!cols'] = colWidths;
  
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}-${new Date().getTime()}.xlsx`);
};

// Export to PDF
export const exportToPDF = (columns, data, fileName, title = '') => {
  const doc = new jsPDF();
  
  // Set title
  if (title) {
    doc.setFontSize(16);
    doc.text(title, 14, 22);
  }
  
  // Create table
  const tableColumn = columns.map(col => col.label);
  const tableRows = data.map(item => 
    columns.map(col => {
      const value = item[col.key];
      // Format currency values
      if (typeof value === 'string' && value.includes('$')) {
        return value;
      }
      // Format numbers
      if (typeof value === 'number') {
        return value.toLocaleString('en-US');
      }
      return String(value || '');
    })
  );

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    margin: { top: title ? 35 : 14 },
    didDrawPage: (data) => {
      // Footer
      doc.setFontSize(10);
      doc.text(
        `Page ${data.pageCount}`,
        doc.internal.pageSize.getWidth() / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: 'center' }
      );
    }
  });

  doc.save(`${fileName}-${new Date().getTime()}.pdf`);
};

// Export Reports to Excel/PDF
export const exportReports = (products, format = 'excel') => {
  const data = products.map(p => ({
    'Sản phẩm': p.product,
    'Danh mục': p.category,
    'Lượng bán': p.sold,
    'Doanh thu': p.revenue,
    'Tăng trưởng': p.growth,
  }));

  if (format === 'excel') {
    exportToExcel(data, 'BaoCao-SanPhamBanChay', 'Báo Cáo');
  } else {
    const columns = [
      { key: 'Sản phẩm', label: 'Sản phẩm' },
      { key: 'Danh mục', label: 'Danh mục' },
      { key: 'Lượng bán', label: 'Lượng bán' },
      { key: 'Doanh thu', label: 'Doanh thu' },
      { key: 'Tăng trưởng', label: 'Tăng trưởng' },
    ];
    exportToPDF(columns, data, 'BaoCao-SanPhamBanChay', 'Báo Cáo Sản Phẩm Bán Chạy');
  }
};

// Export Pricing to Excel/PDF
export const exportPricing = (pricings, format = 'excel') => {
  const data = pricings.map(p => ({
    'Sản phẩm': p.productName,
    'Danh mục': p.category,
    'Giá lẻ': `$${parseFloat(p.retail).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    'Giá buôn': `$${parseFloat(p.wholesale).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    'Giá khối': `$${parseFloat(p.bulk).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
  }));

  if (format === 'excel') {
    exportToExcel(data, 'BangGia', 'Bảng Giá');
  } else {
    const columns = [
      { key: 'Sản phẩm', label: 'Sản phẩm' },
      { key: 'Danh mục', label: 'Danh mục' },
      { key: 'Giá lẻ', label: 'Giá lẻ' },
      { key: 'Giá buôn', label: 'Giá buôn' },
      { key: 'Giá khối', label: 'Giá khối' },
    ];
    exportToPDF(columns, data, 'BangGia', 'Bảng Giá');
  }
};

// Export Categories to Excel/PDF
export const exportCategories = (categories, format = 'excel') => {
  const data = categories.map(c => ({
    'Tên danh mục': c.name,
    'Số sản phẩm': c.products,
    'Doanh thu': c.revenue,
  }));

  if (format === 'excel') {
    exportToExcel(data, 'DanhMuc', 'Danh Mục');
  } else {
    const columns = [
      { key: 'Tên danh mục', label: 'Tên danh mục' },
      { key: 'Số sản phẩm', label: 'Số sản phẩm' },
      { key: 'Doanh thu', label: 'Doanh thu' },
    ];
    exportToPDF(columns, data, 'DanhMuc', 'Danh Mục Sản Phẩm');
  }
};

// Export Products to Excel/PDF
export const exportProducts = (products, format = 'excel') => {
  const data = products.map(p => ({
    'Sản phẩm': p.title,
    'Danh mục': p.category,
    'Giá': `$${p.price}`,
    'Tồn kho': `${p.stock} cái`,
    'Đánh giá': p.rating ? p.rating.toFixed(1) : 'N/A',
    'Trạng thái': p.stock > 0 ? 'Có sẵn' : 'Hết hàng',
  }));

  if (format === 'excel') {
    exportToExcel(data, 'SanPham', 'Sản Phẩm');
  } else {
    const columns = [
      { key: 'Sản phẩm', label: 'Sản phẩm' },
      { key: 'Danh mục', label: 'Danh mục' },
      { key: 'Giá', label: 'Giá' },
      { key: 'Tồn kho', label: 'Tồn kho' },
      { key: 'Đánh giá', label: 'Đánh giá' },
      { key: 'Trạng thái', label: 'Trạng thái' },
    ];
    exportToPDF(columns, data, 'SanPham', 'Danh Sách Sản Phẩm');
  }
};

// Export Inventory to Excel/PDF
export const exportInventory = (warehouses, format = 'excel') => {
  const data = warehouses.map(w => ({
    'Kho': w.warehouse,
    'Tổng tồn': w.totalItems,
    'Đang đặt trữ': w.reserved,
    'Khả dụng': w.available,
  }));

  if (format === 'excel') {
    exportToExcel(data, 'QuanLyKho', 'Kho');
  } else {
    const columns = [
      { key: 'Kho', label: 'Kho' },
      { key: 'Tổng tồn', label: 'Tổng tồn' },
      { key: 'Đang đặt trữ', label: 'Đang đặt trữ' },
      { key: 'Khả dụng', label: 'Khả dụng' },
    ];
    exportToPDF(columns, data, 'QuanLyKho', 'Quản Lý Kho');
  }
};

export default {
  exportToExcel,
  exportToPDF,
  exportReports,
  exportPricing,
  exportCategories,
  exportProducts,
  exportInventory,
};
