import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';
import { Product, User, Review, Order, AdminUser } from './firebase-services';

// Extend jsPDF type to include autoTable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export interface ReportOptions {
  title: string;
  subtitle?: string;
  includeSummary?: boolean;
  includeCharts?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
  filters?: {
    [key: string]: any;
  };
}

export interface ProductReportData {
  products: Product[];
  summary: {
    totalProducts: number;
    totalValue: number;
    lowStockCount: number;
    categoryBreakdown: { [category: string]: number };
  };
}

export interface SystemReportData {
  systemStats: {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalReviews: number;
    systemUptime: string;
    lastBackup: string;
    adminUsers: AdminUser[];
  };
  activityLogs: Array<{
    timestamp: string;
    action: string;
    user: string;
    details: string;
  }>;
}

export interface UserReportData {
  users: User[];
  adminUsers: AdminUser[];
  loginActivity: Array<{
    userId: string;
    userName: string;
    email: string;
    lastLogin: string;
    loginCount: number;
    ipAddress?: string;
  }>;
  summary: {
    totalUsers: number;
    totalAdmins: number;
    activeUsers: number;
    newUsersThisMonth: number;
  };
}

export interface ReviewReportData {
  reviews: Review[];
  inquiries: Review[];
  summary: {
    totalReviews: number;
    totalInquiries: number;
    averageRating: number;
    statusBreakdown: {
      pending: number;
      approved: number;
      rejected: number;
      responded: number;
    };
  };
}

export class ReportService {
  private static instance: ReportService;

  public static getInstance(): ReportService {
    if (!ReportService.instance) {
      ReportService.instance = new ReportService();
    }
    return ReportService.instance;
  }

  // Generate Product Management Report
  async generateProductReport(data: ProductReportData, options: ReportOptions = { title: 'Product Management Report' }): Promise<{ pdfBlob: Blob; csvBlob: Blob }> {
    const { products, summary } = data;
    
    // Generate PDF
    const pdf = new jsPDF();
    
    // Title
    pdf.setFontSize(20);
    pdf.text(options.title, 20, 20);
    
    if (options.subtitle) {
      pdf.setFontSize(12);
      pdf.text(options.subtitle, 20, 30);
    }
    
    // Summary section
    if (options.includeSummary) {
      pdf.setFontSize(14);
      pdf.text('Summary', 20, 45);
      
      const summaryData = [
        ['Total Products', summary.totalProducts.toString()],
        ['Total Inventory Value', `Rs ${summary.totalValue.toFixed(2)}`],
        ['Low Stock Items', summary.lowStockCount.toString()],
      ];
      
      autoTable(pdf, {
        startY: 50,
        head: [['Metric', 'Value']],
        body: summaryData,
        theme: 'grid',
      });
      
      // Category breakdown
      pdf.setFontSize(12);
      pdf.text('Category Breakdown', 20, 80);
      
      const categoryData = Object.entries(summary.categoryBreakdown).map(([category, count]) => [category, count.toString()]);
      autoTable(pdf, {
        startY: 85,
        head: [['Category', 'Count']],
        body: categoryData,
        theme: 'grid',
      });
    }
    
    // Products table
    pdf.addPage();
    pdf.setFontSize(14);
    pdf.text('Product Details', 20, 20);
    
    const productData = products.map(product => [
      product.name,
      product.category,
      `Rs ${product.price.toFixed(2)}`,
      product.stock.toString(),
      product.stock <= 5 ? 'Low Stock' : 'In Stock',
      product.description || 'N/A'
    ]);
    
    autoTable(pdf, {
      startY: 30,
      head: [['Product Name', 'Category', 'Price', 'Stock', 'Status', 'Description']],
      body: productData,
      theme: 'grid',
      styles: { fontSize: 8 },
      columnStyles: {
        2: { halign: 'right' },
        3: { halign: 'center' },
        4: { halign: 'center' }
      }
    });
    
    // Generate CSV
    const csvData = products.map(product => ({
      'Product ID': product.id,
      'Product Name': product.name,
      'Category': product.category,
      'Price': product.price,
      'Stock': product.stock,
      'Status': product.stock <= 5 ? 'Low Stock' : 'In Stock',
      'Description': product.description || '',
      'Created At': product.createdAt,
      'Updated At': product.updatedAt
    }));
    
    const csv = Papa.unparse(csvData);
    const csvBlob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    
    return {
      pdfBlob: pdf.output('blob'),
      csvBlob
    };
  }

  // Generate System Management Report
  async generateSystemReport(data: SystemReportData, options: ReportOptions = { title: 'System Management Report' }): Promise<{ pdfBlob: Blob; csvBlob: Blob }> {
    const { systemStats, activityLogs } = data;
    
    const pdf = new jsPDF();
    
    // Title
    pdf.setFontSize(20);
    pdf.text(options.title, 20, 20);
    
    if (options.subtitle) {
      pdf.setFontSize(12);
      pdf.text(options.subtitle, 20, 30);
    }
    
    // System Statistics
    pdf.setFontSize(14);
    pdf.text('System Statistics', 20, 45);
    
    const statsData = [
      ['Total Users', (systemStats.totalUsers || 0).toString()],
      ['Total Products', (systemStats.totalProducts || 0).toString()],
      ['Total Orders', (systemStats.totalOrders || 0).toString()],
      ['Total Reviews', (systemStats.totalReviews || 0).toString()],
      ['System Uptime', systemStats.systemUptime || '99.9%'],
      ['Last Backup', systemStats.lastBackup ? new Date(systemStats.lastBackup).toLocaleDateString() : 'N/A']
    ];
    
    autoTable(pdf, {
      startY: 50,
      head: [['Metric', 'Value']],
      body: statsData,
      theme: 'grid',
    });
    
    // Admin Users
    pdf.addPage();
    pdf.setFontSize(14);
    pdf.text('Admin Users', 20, 20);
    
    const adminData = systemStats.adminUsers.map(admin => [
      admin.adminID,
      admin.email,
      admin.role.replace('_', ' ').toUpperCase(),
      Object.entries(admin.permissions).filter(([_, value]) => value).map(([key, _]) => key).join(', '),
      admin.lastLogin ? new Date(admin.lastLogin.toDate ? admin.lastLogin.toDate() : admin.lastLogin).toLocaleDateString() : 'Never'
    ]);
    
    autoTable(pdf, {
      startY: 30,
      head: [['Admin ID', 'Email', 'Role', 'Permissions', 'Last Login']],
      body: adminData,
      theme: 'grid',
      styles: { fontSize: 9 }
    });
    
    // Activity Logs
    if (activityLogs.length > 0) {
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.text('Recent Activity Logs', 20, 20);
      
      const logData = activityLogs.slice(0, 50).map(log => [ // Limit to 50 most recent
        new Date(log.timestamp).toLocaleDateString(),
        log.action,
        log.user,
        log.details
      ]);
      
      autoTable(pdf, {
        startY: 30,
        head: [['Date', 'Action', 'User', 'Details']],
        body: logData,
        theme: 'grid',
        styles: { fontSize: 8 }
      });
    }
    
    // Generate CSV
    const csvData = [
      // System stats
      ...statsData.map(([metric, value]) => ({ Type: 'System Stat', Metric: metric, Value: value, Date: '', User: '', Details: '' })),
      // Admin users
      ...(systemStats.adminUsers || []).map(admin => ({ 
        Type: 'Admin User', 
        Metric: 'Admin Account', 
        Value: admin.adminID, 
        Date: admin.lastLogin ? new Date(admin.lastLogin.toDate ? admin.lastLogin.toDate() : admin.lastLogin).toLocaleDateString() : 'Never',
        User: admin.email,
        Details: `${admin.role} - ${Object.entries(admin.permissions).filter(([_, value]) => value).map(([key, _]) => key).join(', ')}`
      })),
      // Activity logs
      ...activityLogs.map(log => ({ 
        Type: 'Activity Log', 
        Metric: log.action, 
        Value: '', 
        Date: new Date(log.timestamp).toLocaleDateString(),
        User: log.user,
        Details: log.details
      }))
    ];
    
    const csv = Papa.unparse(csvData);
    const csvBlob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    
    return {
      pdfBlob: pdf.output('blob'),
      csvBlob
    };
  }

  // Generate User Login Management Report
  async generateUserReport(data: UserReportData, options: ReportOptions = { title: 'User Login Management Report' }): Promise<{ pdfBlob: Blob; csvBlob: Blob }> {
    const { users, adminUsers, loginActivity, summary } = data;
    
    const pdf = new jsPDF();
    
    // Title
    pdf.setFontSize(20);
    pdf.text(options.title, 20, 20);
    
    if (options.subtitle) {
      pdf.setFontSize(12);
      pdf.text(options.subtitle, 20, 30);
    }
    
    // Summary
    pdf.setFontSize(14);
    pdf.text('User Summary', 20, 45);
    
    const summaryData = [
      ['Total Users', summary.totalUsers.toString()],
      ['Total Admins', summary.totalAdmins.toString()],
      ['Active Users', summary.activeUsers.toString()],
      ['New Users This Month', summary.newUsersThisMonth.toString()]
    ];
    
    autoTable(pdf, {
      startY: 50,
      head: [['Metric', 'Count']],
      body: summaryData,
      theme: 'grid',
    });
    
    // Regular Users
    pdf.addPage();
    pdf.setFontSize(14);
    pdf.text('Regular Users', 20, 20);
    
    const userData = users.map(user => [
      user.firstName + ' ' + user.lastName,
      user.email,
      user.phone || 'N/A',
      user.address || 'N/A',
      new Date(user.createdAt).toLocaleDateString()
    ]);
    
    autoTable(pdf, {
      startY: 30,
      head: [['Name', 'Email', 'Phone', 'Address', 'Joined']],
      body: userData,
      theme: 'grid',
      styles: { fontSize: 9 }
    });
    
    // Admin Users
    pdf.addPage();
    pdf.setFontSize(14);
    pdf.text('Admin Users', 20, 20);
    
    const adminData = adminUsers.map(admin => [
      admin.adminID,
      admin.email,
      admin.role.replace('_', ' ').toUpperCase(),
      admin.lastLogin ? new Date(admin.lastLogin.toDate ? admin.lastLogin.toDate() : admin.lastLogin).toLocaleDateString() : 'Never'
    ]);
    
    autoTable(pdf, {
      startY: 30,
      head: [['Admin ID', 'Email', 'Role', 'Last Login']],
      body: adminData,
      theme: 'grid',
      styles: { fontSize: 9 }
    });
    
    // Login Activity
    if (loginActivity.length > 0) {
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.text('Login Activity', 20, 20);
      
      const activityData = loginActivity.slice(0, 50).map(activity => [ // Limit to 50 most recent
        activity.userName,
        activity.email,
        new Date(activity.lastLogin).toLocaleDateString(),
        activity.loginCount.toString(),
        activity.ipAddress || 'N/A'
      ]);
      
      autoTable(pdf, {
        startY: 30,
        head: [['User Name', 'Email', 'Last Login', 'Login Count', 'IP Address']],
        body: activityData,
        theme: 'grid',
        styles: { fontSize: 8 }
      });
    }
    
    // Generate CSV
    const csvData = [
      // Summary
      ...summaryData.map(([metric, count]) => ({ Type: 'Summary', Name: metric, Email: '', Phone: '', Role: '', LastLogin: '', LoginCount: count, IPAddress: '' })),
      // Regular users
      ...users.map(user => ({ 
        Type: 'Regular User', 
        Name: user.firstName + ' ' + user.lastName, 
        Email: user.email, 
        Phone: user.phone || '', 
        Role: 'User',
        LastLogin: '',
        LoginCount: '',
        IPAddress: ''
      })),
      // Admin users
      ...adminUsers.map(admin => ({ 
        Type: 'Admin User', 
        Name: admin.adminID, 
        Email: admin.email, 
        Phone: '', 
        Role: admin.role,
        LastLogin: admin.lastLogin ? new Date(admin.lastLogin.toDate ? admin.lastLogin.toDate() : admin.lastLogin).toLocaleDateString() : 'Never',
        LoginCount: '',
        IPAddress: ''
      })),
      // Login activity
      ...loginActivity.map(activity => ({ 
        Type: 'Login Activity', 
        Name: activity.userName, 
        Email: activity.email, 
        Phone: '', 
        Role: '',
        LastLogin: new Date(activity.lastLogin).toLocaleDateString(),
        LoginCount: activity.loginCount.toString(),
        IPAddress: activity.ipAddress || ''
      }))
    ];
    
    const csv = Papa.unparse(csvData);
    const csvBlob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    
    return {
      pdfBlob: pdf.output('blob'),
      csvBlob
    };
  }

  // Generate Reviews and Inquiry Management Report
  async generateReviewReport(data: ReviewReportData, options: ReportOptions = { title: 'Reviews and Inquiry Management Report' }): Promise<{ pdfBlob: Blob; csvBlob: Blob }> {
    const { reviews, inquiries, summary } = data;
    
    const pdf = new jsPDF();
    
    // Title
    pdf.setFontSize(20);
    pdf.text(options.title, 20, 20);
    
    if (options.subtitle) {
      pdf.setFontSize(12);
      pdf.text(options.subtitle, 20, 30);
    }
    
    // Summary
    pdf.setFontSize(14);
    pdf.text('Summary', 20, 45);
    
    const summaryData = [
      ['Total Reviews', summary.totalReviews.toString()],
      ['Total Inquiries', summary.totalInquiries.toString()],
      ['Average Rating', summary.averageRating.toFixed(2)],
      ['Pending', summary.statusBreakdown.pending.toString()],
      ['Approved', summary.statusBreakdown.approved.toString()],
      ['Rejected', summary.statusBreakdown.rejected.toString()],
      ['Responded', summary.statusBreakdown.responded.toString()]
    ];
    
    autoTable(pdf, {
      startY: 50,
      head: [['Metric', 'Count']],
      body: summaryData,
      theme: 'grid',
    });
    
    // Reviews
    if (reviews.length > 0) {
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.text('Product Reviews', 20, 20);
      
      const reviewData = reviews.map(review => [
        review.userName || 'Anonymous',
        review.productName || 'Unknown Product',
        review.rating.toString(),
        review.comment.substring(0, 50) + (review.comment.length > 50 ? '...' : ''),
        (review as any).status || 'pending',
        new Date(review.createdAt).toLocaleDateString()
      ]);
      
      autoTable(pdf, {
        startY: 30,
        head: [['User', 'Product', 'Rating', 'Comment', 'Status', 'Date']],
        body: reviewData,
        theme: 'grid',
        styles: { fontSize: 8 }
      });
    }
    
    // Inquiries
    if (inquiries.length > 0) {
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.text('Customer Inquiries', 20, 20);
      
      const inquiryData = inquiries.map(inquiry => [
        inquiry.userName || 'Anonymous',
        inquiry.userEmail || 'No email',
        inquiry.productName || 'General Inquiry',
        inquiry.comment.substring(0, 80) + (inquiry.comment.length > 80 ? '...' : ''),
        (inquiry as any).status || 'pending',
        new Date(inquiry.createdAt).toLocaleDateString()
      ]);
      
      autoTable(pdf, {
        startY: 30,
        head: [['Name', 'Email', 'Subject', 'Message', 'Status', 'Date']],
        body: inquiryData,
        theme: 'grid',
        styles: { fontSize: 8 }
      });
    }
    
    // Generate CSV
    const csvData = [
      // Summary
      ...summaryData.map(([metric, count]) => ({ Type: 'Summary', User: metric, Product: '', Rating: '', Comment: count, Status: '', Date: '' })),
      // Reviews
      ...reviews.map(review => ({ 
        Type: 'Review', 
        User: review.userName || 'Anonymous', 
        Product: review.productName || 'Unknown Product', 
        Rating: review.rating.toString(),
        Comment: review.comment,
        Status: (review as any).status || 'pending',
        Date: new Date(review.createdAt).toLocaleDateString()
      })),
      // Inquiries
      ...inquiries.map(inquiry => ({ 
        Type: 'Inquiry', 
        User: inquiry.userName || 'Anonymous', 
        Product: inquiry.productName || 'General Inquiry', 
        Rating: 'N/A',
        Comment: inquiry.comment,
        Status: (inquiry as any).status || 'pending',
        Date: new Date(inquiry.createdAt).toLocaleDateString()
      }))
    ];
    
    const csv = Papa.unparse(csvData);
    const csvBlob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    
    return {
      pdfBlob: pdf.output('blob'),
      csvBlob
    };
  }

  // Utility method to download file
  downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  // Generate activity logs (simulated for demo)
  generateActivityLogs(): Array<{ timestamp: string; action: string; user: string; details: string }> {
    const actions = [
      'User Login',
      'Product Added',
      'Product Updated',
      'Order Created',
      'Review Submitted',
      'Admin Action',
      'System Backup',
      'User Registration'
    ];
    
    const users = ['Admin', 'System', 'Customer'];
    
    const logs = [];
    for (let i = 0; i < 20; i++) {
      const date = new Date();
      date.setHours(date.getHours() - Math.random() * 24 * 7); // Random time in last week
      
      logs.push({
        timestamp: date.toISOString(),
        action: actions[Math.floor(Math.random() * actions.length)],
        user: users[Math.floor(Math.random() * users.length)],
        details: `Action performed successfully at ${date.toLocaleTimeString()}`
      });
    }
    
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // Generate login activity (simulated for demo)
  generateLoginActivity(users: User[], adminUsers: AdminUser[]): Array<{ userId: string; userName: string; email: string; lastLogin: string; loginCount: number; ipAddress?: string }> {
    const loginActivity = [];
    
    // Regular users login activity
    users.forEach(user => {
      const lastLogin = new Date();
      lastLogin.setDate(lastLogin.getDate() - Math.random() * 30); // Random time in last 30 days
      
      loginActivity.push({
        userId: user.id || '',
        userName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        lastLogin: lastLogin.toISOString(),
        loginCount: Math.floor(Math.random() * 50) + 1,
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`
      });
    });
    
    // Admin users login activity
    adminUsers.forEach(admin => {
      const lastLogin = new Date();
      lastLogin.setDate(lastLogin.getDate() - Math.random() * 7); // Random time in last 7 days
      
      loginActivity.push({
        userId: admin.id || '',
        userName: admin.adminID,
        email: admin.email,
        lastLogin: lastLogin.toISOString(),
        loginCount: Math.floor(Math.random() * 100) + 1,
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`
      });
    });
    
    return loginActivity.sort((a, b) => new Date(b.lastLogin).getTime() - new Date(a.lastLogin).getTime());
  }
}

export const reportService = ReportService.getInstance();
