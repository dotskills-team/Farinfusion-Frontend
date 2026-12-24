/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IOrderStats {
  PENDING: number;
  CONFIRMED: number;
  COMPLETED: number;
  CANCELLED: number;
  COURIER_ASSIGNED: number;
  NO_RESPONSE: number;
  WAITING_FOR_STOCK?: number;
  IN_TRANSIT: number;
}

export interface IStaffEarning {
  _id: string;
  sellerId: string;
  sellerName: string;
  email: string;
  phone: number;
  totalOrders: number;
  totalOrderValue: number;
  shippingCost: number;
  totalEarnings: number
}

export interface IDashboardOverview {
  totalOrders: number;
  totalRevenue: number;
  totalSentToCourier?: number;
  totalUsers?: number;
  staffPerformance?: {
    /** null for orders without a seller */
    _id: string | null;
    sellerName: string;
    email?: string;
    phone?: string;
    role?: string;
    profileImage?: string;

    totalOrders: number;
    pendingOrders: number;
    confirmedOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    partialOrders: number;
    waitingOrders: number;

    revenue: number;
    totalCommission: number;
  }[];

  myPerformance?: {
    totalOrders: number;
    pendingOrders: number;
    confirmedOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    partialOrders: number;
    revenue: number;
    totalCommission: number;
    commissionPerOrder: number;
  };
  totalProducts?: number;
  totalCost: number;
  totalSalary: number;
  netProfit: number;
  staffEarnings?: IStaffEarning[];
  orderStats: IOrderStats;
  recentOrders: any[];
  role: string;
}
