'use client'

import { useEffect, useState } from 'react'
import { AdminRoute } from '@/components/AdminRoute'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, FileText, DollarSign, Shield } from 'lucide-react'
import { QuotesTable } from '@/components/admin/QuotesTable'
import { PlansManager } from '@/components/admin/PlansManager'

function AdminDashboardContent() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuotes: 0,
    pendingQuotes: 0,
    approvedQuotes: 0,
    totalPayments: 0,
    totalPlans: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      // Fetch user count
      const { count: userCount } = await supabase
        .from('quotes')
        .select('user_id', { count: 'exact', head: true })

      // Fetch quotes
      const { data: quotes } = await supabase
        .from('quotes')
        .select('status')

      // Fetch payments
      const { data: payments } = await supabase
        .from('payments')
        .select('amount, status')

      // Fetch plans count
      const { count: plansCount } = await supabase
        .from('insurance_plans')
        .select('*', { count: 'exact', head: true })

      const pendingQuotes = quotes?.filter(q => q.status === 'requested').length || 0
      const approvedQuotes = quotes?.filter(q => q.status === 'approved').length || 0
      const completedPayments = payments?.filter(p => p.status === 'completed') || []
      const totalPaymentsAmount = completedPayments.reduce((sum, p) => sum + Number(p.amount), 0)

      setStats({
        totalUsers: userCount || 0,
        totalQuotes: quotes?.length || 0,
        pendingQuotes,
        approvedQuotes,
        totalPayments: totalPaymentsAmount,
        totalPlans: plansCount || 0,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage insurance plans, quotes, and monitor analytics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quotes</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalQuotes}</div>
            <p className="text-xs text-muted-foreground">
              {stats.pendingQuotes} pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved Quotes</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.approvedQuotes}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalQuotes > 0 ? Math.round((stats.approvedQuotes / stats.totalQuotes) * 100) : 0}% approval rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.totalPayments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Revenue generated
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Insurance Plans</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPlans}</div>
            <p className="text-xs text-muted-foreground">
              Active plans
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Management */}
      <Tabs defaultValue="quotes" className="space-y-6">
        <TabsList>
          <TabsTrigger value="quotes">Quotes Management</TabsTrigger>
          <TabsTrigger value="plans">Plans Management</TabsTrigger>
        </TabsList>

        <TabsContent value="quotes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Quote Requests</CardTitle>
              <CardDescription>
                Manage and approve customer quote requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <QuotesTable onUpdate={fetchStats} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Insurance Plans</CardTitle>
              <CardDescription>
                Add, edit, or remove insurance plans
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PlansManager onUpdate={fetchStats} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function AdminDashboardPage() {
  return (
    <AdminRoute>
      <AdminDashboardContent />
    </AdminRoute>
  )
}

