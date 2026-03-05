import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send low stock alert email
export const sendLowStockAlert = async (product, adminEmail) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: adminEmail,
      subject: `⚠️ Low Stock Alert: ${product.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h2 style="color: #ff9800; margin-bottom: 20px;">⚠️ Low Stock Alert</h2>
            <p style="font-size: 16px; color: #333;">The following product is running low on stock:</p>
            
            <div style="background-color: #fff3e0; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #666;">Product Name:</td>
                  <td style="padding: 10px; color: #333;">${product.name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #666;">SKU:</td>
                  <td style="padding: 10px; color: #333;">${product.sku}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #666;">Category:</td>
                  <td style="padding: 10px; color: #333;">${product.category}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #666;">Current Stock:</td>
                  <td style="padding: 10px; color: #d32f2f; font-weight: bold;">${product.stock}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #666;">Reorder Level:</td>
                  <td style="padding: 10px; color: #333;">${product.reorderLevel}</td>
                </tr>
              </table>
            </div>
            
            <p style="font-size: 14px; color: #666; margin-top: 20px;">
              Please reorder this product to maintain adequate inventory levels.
            </p>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #999; font-size: 12px;">
              <p>This is an automated message from your ERP System</p>
            </div>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Low stock alert sent for product: ${product.name}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return false;
  }
};

// Check inventory and send alerts
export const checkInventoryLevels = async (Product, User) => {
  try {
    // Get all products with low stock
    const lowStockProducts = await Product.find({
      $expr: { $lte: ['$stock', '$reorderLevel'] }
    });

    if (lowStockProducts.length > 0) {
      // Get all admin emails
      const admins = await User.find({ role: 'Admin', status: 'Active' });
      
      for (const product of lowStockProducts) {
        for (const admin of admins) {
          if (admin.email) {
            await sendLowStockAlert(product, admin.email);
          }
        }
      }
      
      console.log(`✅ Sent ${lowStockProducts.length} low stock alerts`);
    }
  } catch (error) {
    console.error('❌ Error checking inventory levels:', error);
  }
};

export default { sendLowStockAlert, checkInventoryLevels };
