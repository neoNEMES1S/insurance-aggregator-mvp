'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { InsurancePlan, InsuranceType } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { Plus, Edit, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function PlansManager({ onUpdate }: { onUpdate: () => void }) {
  const [plans, setPlans] = useState<InsurancePlan[]>([])
  const [types, setTypes] = useState<InsuranceType[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPlan, setEditingPlan] = useState<InsurancePlan | null>(null)
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    type_id: '',
    provider_name: '',
    coverage_amount: '',
    premium: '',
    benefits: '',
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [plansRes, typesRes] = await Promise.all([
        supabase.from('insurance_plans').select(`
          *,
          insurance_types (
            id,
            name,
            description
          )
        `).order('created_at', { ascending: false }),
        supabase.from('insurance_types').select('*').order('name')
      ])

      if (plansRes.error) throw plansRes.error
      if (typesRes.error) throw typesRes.error

      setPlans(plansRes.data || [])
      setTypes(typesRes.data || [])
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleOpenDialog = (plan?: InsurancePlan) => {
    if (plan) {
      setEditingPlan(plan)
      setFormData({
        type_id: plan.type_id.toString(),
        provider_name: plan.provider_name,
        coverage_amount: plan.coverage_amount?.toString() || '',
        premium: plan.premium.toString(),
        benefits: plan.benefits.join('\n'),
      })
    } else {
      setEditingPlan(null)
      setFormData({
        type_id: '',
        provider_name: '',
        coverage_amount: '',
        premium: '',
        benefits: '',
      })
    }
    setDialogOpen(true)
  }

  const handleSubmit = async () => {
    try {
      const benefits = formData.benefits.split('\n').filter(b => b.trim())
      
      const planData = {
        type_id: parseInt(formData.type_id),
        provider_name: formData.provider_name,
        coverage_amount: formData.coverage_amount ? parseFloat(formData.coverage_amount) : null,
        premium: parseFloat(formData.premium),
        benefits,
      }

      if (editingPlan) {
        const { error } = await supabase
          .from('insurance_plans')
          .update(planData)
          .eq('id', editingPlan.id)
        
        if (error) throw error
        toast({ title: 'Success', description: 'Plan updated successfully' })
      } else {
        const { error } = await supabase
          .from('insurance_plans')
          .insert(planData)
        
        if (error) throw error
        toast({ title: 'Success', description: 'Plan created successfully' })
      }

      setDialogOpen(false)
      fetchData()
      onUpdate()
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    }
  }

  const handleDelete = async (planId: number) => {
    if (!confirm('Are you sure you want to delete this plan?')) return

    try {
      const { error } = await supabase
        .from('insurance_plans')
        .delete()
        .eq('id', planId)

      if (error) throw error

      toast({ title: 'Success', description: 'Plan deleted successfully' })
      fetchData()
      onUpdate()
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add New Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</DialogTitle>
              <DialogDescription>
                {editingPlan ? 'Update the insurance plan details' : 'Create a new insurance plan'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Insurance Type *</Label>
                <Select value={formData.type_id} onValueChange={(value) => setFormData({ ...formData, type_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type.id} value={type.id.toString()}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Provider Name *</Label>
                <Input
                  value={formData.provider_name}
                  onChange={(e) => setFormData({ ...formData, provider_name: e.target.value })}
                  placeholder="e.g., Star Health Comprehensive"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Coverage Amount</Label>
                  <Input
                    type="number"
                    value={formData.coverage_amount}
                    onChange={(e) => setFormData({ ...formData, coverage_amount: e.target.value })}
                    placeholder="e.g., 500000"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Premium (per year) *</Label>
                  <Input
                    type="number"
                    value={formData.premium}
                    onChange={(e) => setFormData({ ...formData, premium: e.target.value })}
                    placeholder="e.g., 8500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Benefits (one per line) *</Label>
                <textarea
                  className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  placeholder="Cashless hospitalization&#10;Pre and post hospitalization&#10;Daycare procedures&#10;..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>
                {editingPlan ? 'Update' : 'Create'} Plan
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4 font-semibold">Provider</th>
              <th className="text-left p-4 font-semibold">Type</th>
              <th className="text-left p-4 font-semibold">Coverage</th>
              <th className="text-left p-4 font-semibold">Premium</th>
              <th className="text-left p-4 font-semibold">Benefits</th>
              <th className="text-left p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{plan.provider_name}</td>
                <td className="p-4">
                  <span className="inline-block px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                    {(plan.insurance_types as any)?.name}
                  </span>
                </td>
                <td className="p-4">
                  {plan.coverage_amount ? `₹${plan.coverage_amount.toLocaleString()}` : '-'}
                </td>
                <td className="p-4">₹{plan.premium.toLocaleString()}</td>
                <td className="p-4 text-sm text-gray-600">{plan.benefits.length} benefits</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDialog(plan)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 border-red-300 hover:bg-red-50"
                      onClick={() => handleDelete(plan.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

