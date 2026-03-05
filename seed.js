import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Customer from './models/Customer.js';
import Supplier from './models/Supplier.js';
import SalesOrder from './models/SalesOrder.js';
import PurchaseOrder from './models/PurchaseOrder.js';
import GRN from './models/GRN.js';
import Invoice from './models/Invoice.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Customer.deleteMany({});
    await Supplier.deleteMany({});
    await SalesOrder.deleteMany({});
    await PurchaseOrder.deleteMany({});
    await GRN.deleteMany({});
    await Invoice.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Admin User
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@erp.com',
      password: hashedPassword,
      role: 'Admin',
      phone: '555-0001',
      address: '123 Admin Street',
      department: 'Management',
      status: 'Active'
    });
    console.log('👤 Created Admin User (email: admin@erp.com, password: admin123)');

    // Create Products
    const products = await Product.insertMany([
      { name: 'Dell Laptop XPS 15', sku: 'LAP-001', category: 'Electronics', price: 1299, stock: 25 },
      { name: 'HP Laptop ProBook', sku: 'LAP-002', category: 'Electronics', price: 899, stock: 30 },
      { name: 'Logitech Wireless Mouse', sku: 'MOU-001', category: 'Accessories', price: 29.99, stock: 150 },
      { name: 'Mechanical Keyboard RGB', sku: 'KEY-001', category: 'Accessories', price: 89.99, stock: 75 },
      { name: 'Samsung 27" Monitor', sku: 'MON-001', category: 'Electronics', price: 349, stock: 40 },
      { name: 'USB-C Hub 7-in-1', sku: 'HUB-001', category: 'Accessories', price: 45.99, stock: 100 },
      { name: 'Wireless Headphones', sku: 'AUD-001', category: 'Audio', price: 199, stock: 60 },
      { name: 'Webcam HD 1080p', sku: 'CAM-001', category: 'Electronics', price: 79.99, stock: 85 },
      { name: 'Office Chair Ergonomic', sku: 'FUR-001', category: 'Furniture', price: 299, stock: 20 },
      { name: 'Standing Desk Adjustable', sku: 'FUR-002', category: 'Furniture', price: 499, stock: 15 },
      { name: 'Printer Laser Color', sku: 'PRT-001', category: 'Electronics', price: 399, stock: 12 },
      { name: 'External SSD 1TB', sku: 'STO-001', category: 'Storage', price: 129, stock: 90 },
      { name: 'Laptop Backpack', sku: 'BAG-001', category: 'Accessories', price: 49.99, stock: 120 },
      { name: 'Desk Lamp LED', sku: 'LGT-001', category: 'Accessories', price: 34.99, stock: 80 },
      { name: 'Cable Management Kit', sku: 'ACC-001', category: 'Accessories', price: 19.99, stock: 200 }
    ]);
    console.log(`📦 Created ${products.length} Products`);

    // Create Customers
    const customers = await Customer.insertMany([
      { name: 'John Doe', email: 'john.doe@example.com', phone: '555-1001', address: '123 Main St, New York, NY 10001' },
      { name: 'Jane Smith', email: 'jane.smith@example.com', phone: '555-1002', address: '456 Oak Ave, Los Angeles, CA 90001' },
      { name: 'Robert Johnson', email: 'robert.j@example.com', phone: '555-1003', address: '789 Pine Rd, Chicago, IL 60601' },
      { name: 'Emily Davis', email: 'emily.davis@example.com', phone: '555-1004', address: '321 Elm St, Houston, TX 77001' },
      { name: 'Michael Brown', email: 'michael.b@example.com', phone: '555-1005', address: '654 Maple Dr, Phoenix, AZ 85001' },
      { name: 'Sarah Wilson', email: 'sarah.w@example.com', phone: '555-1006', address: '987 Cedar Ln, Philadelphia, PA 19101' },
      { name: 'David Martinez', email: 'david.m@example.com', phone: '555-1007', address: '147 Birch Ct, San Antonio, TX 78201' },
      { name: 'Lisa Anderson', email: 'lisa.a@example.com', phone: '555-1008', address: '258 Spruce Way, San Diego, CA 92101' }
    ]);
    console.log(`👥 Created ${customers.length} Customers`);

    // Create Suppliers
    const suppliers = await Supplier.insertMany([
      { name: 'Tech Supplies Inc', email: 'contact@techsupplies.com', phone: '555-2001', address: '1000 Industrial Blvd, San Jose, CA 95101' },
      { name: 'Office Depot Pro', email: 'sales@officedepot.com', phone: '555-2002', address: '2000 Commerce St, Dallas, TX 75201' },
      { name: 'Electronics Wholesale', email: 'info@elecwholesale.com', phone: '555-2003', address: '3000 Tech Park, Austin, TX 78701' },
      { name: 'Furniture Direct', email: 'orders@furnituredirect.com', phone: '555-2004', address: '4000 Market St, Seattle, WA 98101' },
      { name: 'Global Components Ltd', email: 'support@globalcomp.com', phone: '555-2005', address: '5000 Supply Chain Dr, Boston, MA 02101' }
    ]);
    console.log(`🏢 Created ${suppliers.length} Suppliers`);

    // Create Purchase Orders
    const purchaseOrders = await PurchaseOrder.insertMany([
      { orderNo: 'PO-2024-001', supplier: 'Tech Supplies Inc', date: new Date('2024-02-15'), total: 12500, status: 'Received' },
      { orderNo: 'PO-2024-002', supplier: 'Office Depot Pro', date: new Date('2024-02-18'), total: 8750, status: 'Received' },
      { orderNo: 'PO-2024-003', supplier: 'Electronics Wholesale', date: new Date('2024-02-20'), total: 15300, status: 'Pending' },
      { orderNo: 'PO-2024-004', supplier: 'Furniture Direct', date: new Date('2024-02-22'), total: 9800, status: 'Pending' },
      { orderNo: 'PO-2024-005', supplier: 'Global Components Ltd', date: new Date('2024-02-25'), total: 6500, status: 'Received' }
    ]);
    console.log(`📋 Created ${purchaseOrders.length} Purchase Orders`);

    // Create Sales Orders
    const salesOrders = await SalesOrder.insertMany([
      { orderNo: 'SO-2024-001', customer: 'John Doe', date: new Date('2024-02-16'), total: 1599, status: 'Completed' },
      { orderNo: 'SO-2024-002', customer: 'Jane Smith', date: new Date('2024-02-17'), total: 2450, status: 'Completed' },
      { orderNo: 'SO-2024-003', customer: 'Robert Johnson', date: new Date('2024-02-19'), total: 899, status: 'Pending' },
      { orderNo: 'SO-2024-004', customer: 'Emily Davis', date: new Date('2024-02-21'), total: 3200, status: 'Pending' },
      { orderNo: 'SO-2024-005', customer: 'Michael Brown', date: new Date('2024-02-23'), total: 1750, status: 'Completed' },
      { orderNo: 'SO-2024-006', customer: 'Sarah Wilson', date: new Date('2024-02-24'), total: 950, status: 'Pending' },
      { orderNo: 'SO-2024-007', customer: 'David Martinez', date: new Date('2024-02-26'), total: 4100, status: 'Pending' }
    ]);
    console.log(`🛒 Created ${salesOrders.length} Sales Orders`);

    // Create GRNs
    const grns = await GRN.insertMany([
      { grnNo: 'GRN-2024-001', poNo: 'PO-2024-001', supplier: 'Tech Supplies Inc', date: new Date('2024-02-16'), items: 'Laptops x 10, Monitors x 15', receivedBy: 'Admin User' },
      { grnNo: 'GRN-2024-002', poNo: 'PO-2024-002', supplier: 'Office Depot Pro', date: new Date('2024-02-19'), items: 'Keyboards x 25, Mice x 50', receivedBy: 'Admin User' },
      { grnNo: 'GRN-2024-003', poNo: 'PO-2024-005', supplier: 'Global Components Ltd', date: new Date('2024-02-26'), items: 'USB Hubs x 30, Cables x 100', receivedBy: 'Admin User' }
    ]);
    console.log(`📦 Created ${grns.length} GRNs`);

    // Create Invoices
    const invoices = await Invoice.insertMany([
      { invoiceNo: 'INV-2024-001', customer: 'John Doe', date: new Date('2024-02-16'), amount: 1599, status: 'Paid' },
      { invoiceNo: 'INV-2024-002', customer: 'Jane Smith', date: new Date('2024-02-17'), amount: 2450, status: 'Paid' },
      { invoiceNo: 'INV-2024-003', customer: 'Robert Johnson', date: new Date('2024-02-19'), amount: 899, status: 'Pending' },
      { invoiceNo: 'INV-2024-004', customer: 'Emily Davis', date: new Date('2024-02-21'), amount: 3200, status: 'Pending' },
      { invoiceNo: 'INV-2024-005', customer: 'Michael Brown', date: new Date('2024-02-23'), amount: 1750, status: 'Paid' },
      { invoiceNo: 'INV-2024-006', customer: 'Sarah Wilson', date: new Date('2024-02-24'), amount: 950, status: 'Overdue' }
    ]);
    console.log(`💰 Created ${invoices.length} Invoices`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: 1 (Admin)`);
    console.log(`   - Products: ${products.length}`);
    console.log(`   - Customers: ${customers.length}`);
    console.log(`   - Suppliers: ${suppliers.length}`);
    console.log(`   - Purchase Orders: ${purchaseOrders.length}`);
    console.log(`   - Sales Orders: ${salesOrders.length}`);
    console.log(`   - GRNs: ${grns.length}`);
    console.log(`   - Invoices: ${invoices.length}`);
    console.log('\n🔐 Login Credentials:');
    console.log('   Email: admin@erp.com');
    console.log('   Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
