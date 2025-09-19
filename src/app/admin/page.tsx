'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Package, ShoppingCart, Users, Star, Plus, Eye, Loader2, AlertCircle } from 'lucide-react'

type Activity = {
  type: 'order' | 'user' | 'product' | 'review'
  message: string
  timestamp: string
  id: string
}

export default function AdminPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    totalReviews: 0
  })
  const [recentActivity, setRecentActivity] = useState<Activity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchRecentActivity = async () => {
      try {
        const response = await fetch('/api/recent-activity');
        const data = await response.json();
        setRecentActivity(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
    fetchRecentActivity();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <Link href="/admin/products/add">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/admin/orders" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold">{stats.totalOrders}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-blue-500" />
            </div>
          </Link>
          
          <Link href="/admin/customers" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Customers</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </Link>
          
          <Link href="/admin/products" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Products</p>
                <p className="text-2xl font-bold">{stats.totalProducts}</p>
              </div>
              <Package className="h-8 w-8 text-purple-500" />
            </div>
          </Link>
          
          <Link href="/admin/reviews" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reviews</p>
                <p className="text-2xl font-bold">{stats.totalReviews}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/admin/orders" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <h3 className="font-medium flex items-center">
                <ShoppingCart className="h-5 w-5 mr-2 text-blue-500" />
                Manage Orders
              </h3>
              <p className="text-sm text-gray-500 mt-1">View and process orders</p>
            </Link>
            
            <Link href="/admin/customers" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <h3 className="font-medium flex items-center">
                <Users className="h-5 w-5 mr-2 text-green-500" />
                Manage Customers
              </h3>
              <p className="text-sm text-gray-500 mt-1">View and manage users</p>
            </Link>
            
            <Link href="/admin/products" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <h3 className="font-medium flex items-center">
                <Package className="h-5 w-5 mr-2 text-purple-500" />
                Manage Products
              </h3>
              <p className="text-sm text-gray-500 mt-1">Add or edit products</p>
            </Link>
            
            <Link href="/admin/reviews" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <h3 className="font-medium flex items-center">
                <Star className="h-5 w-5 mr-2 text-yellow-500" />
                Manage Reviews
              </h3>
              <p className="text-sm text-gray-500 mt-1">View and moderate reviews</p>
            </Link>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Link href="/admin/activity" className="text-sm text-blue-600 hover:underline">
              View All
            </Link>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center items-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
            </div>
          ) : error ? (
            <div className="bg-red-50 p-4 rounded-lg text-red-600 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              {error}
            </div>
          ) : recentActivity.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No recent activity</p>
          ) : (
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start">
                    {activity.type === 'order' && (
                      <ShoppingCart className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    )}
                    {activity.type === 'user' && (
                      <Users className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    )}
                    {activity.type === 'product' && (
                      <Package className="h-5 w-5 text-purple-500 mt-0.5 mr-2 flex-shrink-0" />
                    )}
                    {activity.type === 'review' && (
                      <Star className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-sm text-gray-800">{activity.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}