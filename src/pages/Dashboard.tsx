import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  ShoppingBag, 
  Wallet, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  Heart,
  Calendar
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { getLocalData, KEYS } from '../utils/localStorage';
import { calculateDashboardStats } from '../utils/businessCalculations';

const Dashboard: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const l = getLocalData(KEYS.LISTINGS);
    const o = getLocalData(KEYS.ORDERS);
    const w = getLocalData(KEYS.WISHLIST);
    
    setOrders(o);
    setStats(calculateDashboardStats(l, o, w));
  }, []);

  if (!stats) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Platform Dashboard</h1>
          <p className="text-gray-500">Real-time performance analytics for Campus BookHub</p>
        </div>
        <div className="bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100 flex items-center gap-3">
          <Calendar className="text-blue-600 w-5 h-5" />
          <span className="font-bold text-blue-900">{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard 
          title="Total Listings" 
          value={stats.totalListings} 
          icon={<ShoppingBag className="w-6 h-6 text-blue-600" />}
          color="bg-blue-50"
          trend={{ value: "+12%", isUp: true }}
        />
        <StatCard 
          title="Total Sales" 
          value={`Rs. ${stats.totalSales.toLocaleString()}`} 
          icon={<TrendingUp className="w-6 h-6 text-green-600" />}
          color="bg-green-50"
          trend={{ value: "+5.4%", isUp: true }}
        />
        <StatCard 
          title="Platform Revenue" 
          value={`Rs. ${stats.platformRevenue.toLocaleString()}`} 
          icon={<Wallet className="w-6 h-6 text-purple-600" />}
          color="bg-purple-50"
          trend={{ value: "+8%", isUp: true }}
        />
        <StatCard 
          title="Wishlist Count" 
          value={stats.wishlistCount} 
          icon={<Heart className="w-6 h-6 text-red-600" />}
          color="bg-red-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inventory Breakdown */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
              <BarChart3 className="text-blue-600 w-6 h-6" />
              Inventory Status
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="font-bold text-gray-600">Available</span>
                </div>
                <span className="font-black text-gray-900">{stats.availableListings}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <span className="font-bold text-gray-600">Reserved</span>
                </div>
                <span className="font-black text-gray-900">{stats.reservedListings}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span className="font-bold text-gray-600">Sold Out</span>
                </div>
                <span className="font-black text-gray-900">{stats.soldListings}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
              <ShoppingBag className="text-orange-500 w-6 h-6" />
              Sold Out Books
            </h3>
            {stats.soldItems.length === 0 ? (
              <p className="text-gray-400 text-sm italic">No books sold out yet.</p>
            ) : (
              <div className="space-y-4">
                {stats.soldItems.slice(0, 3).map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img src={item.coverUrl} alt={item.title} className="w-10 h-14 object-cover rounded-md shadow-sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{item.title}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase">Rs. {item.pricePkr}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm h-full">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <Clock className="text-orange-500 w-6 h-6" />
                Recent Orders (Bought)
              </h3>
              <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
            </div>

            {orders.length === 0 ? (
              <div className="py-20 text-center">
                <AlertCircle className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 font-medium">No transactions recorded yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                      <th className="pb-4 pl-2">Book Title</th>
                      <th className="pb-4">Buyer/Seller</th>
                      <th className="pb-4">Amount</th>
                      <th className="pb-4">Fee (8%)</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.map((order) => (
                      <tr key={order.id} className="group">
                        <td className="py-5 pl-2">
                          <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{order.title}</p>
                          <p className="text-xs text-gray-400 font-medium">{order.id}</p>
                        </td>
                        <td className="py-5">
                          <p className="text-sm font-bold text-gray-700">{order.sellerName}</p>
                          <p className="text-xs text-gray-400">To: {order.buyerName}</p>
                        </td>
                        <td className="py-5 font-black text-gray-900">Rs. {order.amountPkr}</td>
                        <td className="py-5 font-bold text-blue-600">Rs. {order.platformFeePkr}</td>
                        <td className="py-5">
                          <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase rounded-full border border-green-100">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
