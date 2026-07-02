export function calculatePlatformFee(amount: number) {
  return Math.round(Number(amount || 0) * 0.08);
}

export function calculateDashboardStats(listings: any[] = [], orders: any[] = [], wishlist: any[] = []) {
  const completedOrders = orders.filter((order) => order.status === "Completed");

  const totalSales = completedOrders.reduce(
    (sum, order) => sum + Number(order.amountPkr || 0),
    0
  );

  const platformRevenue = completedOrders.reduce(
    (sum, order) => sum + Number(order.platformFeePkr || 0),
    0
  );

  return {
    totalListings: listings.length,
    availableListings: listings.filter((item) => item.status === "Available").length,
    reservedListings: listings.filter((item) => item.status === "Reserved").length,
    soldListings: listings.filter((item) => item.status === "Sold").length,
    soldItems: listings.filter((item) => item.status === "Sold"),
    rentalListings: listings.filter((item) => item.listingType === "Rental").length,
    totalOrders: orders.length,
    completedOrders: completedOrders.length,
    totalSales,
    platformRevenue,
    wishlistCount: wishlist.length,
  };
}
