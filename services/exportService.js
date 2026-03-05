import ExcelJS from 'exceljs';

// Export products to Excel
export const exportProductsToExcel = async (products) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Products');

  // Add headers
  worksheet.columns = [
    { header: 'Name', key: 'name', width: 30 },
    { header: 'SKU', key: 'sku', width: 15 },
    { header: 'Category', key: 'category', width: 20 },
    { header: 'Price', key: 'price', width: 12 },
    { header: 'Stock', key: 'stock', width: 10 },
    { header: 'Reorder Level', key: 'reorderLevel', width: 15 },
  ];

  // Style header row
  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF1976D2' }
  };

  // Add data
  products.forEach(product => {
    const row = worksheet.addRow({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      stock: product.stock,
      reorderLevel: product.reorderLevel || 10
    });

    // Highlight low stock items
    if (product.stock <= (product.reorderLevel || 10)) {
      row.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFFEBEE' }
      };
    }
  });

  return workbook;
};

// Export customers to Excel
export const exportCustomersToExcel = async (customers) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Customers');

  worksheet.columns = [
    { header: 'Name', key: 'name', width: 30 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Phone', key: 'phone', width: 15 },
    { header: 'Address', key: 'address', width: 40 },
  ];

  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF2E7D32' }
  };

  customers.forEach(customer => {
    worksheet.addRow({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address
    });
  });

  return workbook;
};

// Export sales orders to Excel
export const exportSalesOrdersToExcel = async (orders) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Sales Orders');

  worksheet.columns = [
    { header: 'Order No', key: 'orderNo', width: 15 },
    { header: 'Customer', key: 'customer', width: 25 },
    { header: 'Date', key: 'date', width: 15 },
    { header: 'Total', key: 'total', width: 12 },
    { header: 'Status', key: 'status', width: 12 },
  ];

  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFED6C02' }
  };

  orders.forEach(order => {
    worksheet.addRow({
      orderNo: order.orderNo,
      customer: order.customer,
      date: new Date(order.date).toLocaleDateString(),
      total: order.total,
      status: order.status
    });
  });

  return workbook;
};

export default { exportProductsToExcel, exportCustomersToExcel, exportSalesOrdersToExcel };
