'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { InsurancePlan, InsuranceType } from '@/types'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'
import { CheckCircle, TrendingUp, Shield } from 'lucide-react'

export default function PlansPage() {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')
  
  const [plans, setPlans] = useState<InsurancePlan[]>([])
  const [types, setTypes] = useState<InsuranceType[]>([])
  const [filteredPlans, setFilteredPlans] = useState<InsurancePlan[]>([])
  const [selectedType, setSelectedType] = useState<string>(typeParam || 'all')
  const [loading, setLoading] = useState(true)
  const [compareList, setCompareList] = useState<number[]>([])
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    filterPlans()
  }, [selectedType, plans])

  const fetchData = async () => {
    try {
      // Fetch insurance types
      const { data: typesData, error: typesError } = await supabase
        .from('insurance_types')
        .select('*')
        .order('name')

      if (typesError) throw typesError

      // Fetch insurance plans with types
      const { data: plansData, error: plansError } = await supabase
        .from('insurance_plans')
        .select(`
          *,
          insurance_types (
            id,
            name,
            description
          )
        `)
        .order('premium')

      if (plansError) throw plansError

      setTypes(typesData || [])
      setPlans(plansData || [])
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load insurance plans',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const filterPlans = () => {
    if (selectedType === 'all') {
      setFilteredPlans(plans)
    } else {
      const filtered = plans.filter((plan) => {
        const typeName = (plan.insurance_types as any)?.name.toLowerCase()
        return typeName === selectedType.toLowerCase()
      })
      setFilteredPlans(filtered)
    }
  }

  const handleCompareToggle = (planId: number) => {
    setCompareList((prev) => {
      if (prev.includes(planId)) {
        return prev.filter((id) => id !== planId)
      } else {
        if (prev.length >= 4) {
          toast({
            title: 'Maximum Reached',
            description: 'You can compare up to 4 plans only',
            variant: 'destructive',
          })
          return prev
        }
        return [...prev, planId]
      }
    })
  }

  const clearCompare = () => {
    setCompareList([])
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Insurance Plans</h1>
        <p className="text-gray-600">Browse and compare insurance plans from top providers</p>
      </div>

      {/* Filter Section */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium">Filter by Type:</label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {types.map((type) => (
                <SelectItem key={type.id} value={type.name.toLowerCase()}>
                  {type.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {compareList.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              {compareList.length} plan{compareList.length > 1 ? 's' : ''} selected
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={clearCompare}
            >
              Clear
            </Button>
            <Link href={`/compare?ids=${compareList.join(',')}`}>
              <Button size="sm">
                Compare Plans
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Plans Grid */}
      {filteredPlans.length === 0 ? (
        <div className="text-center py-16">
          <Shield className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">No plans found</h3>
          <p className="text-gray-600">Try selecting a different category</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlans.map((plan) => (
            <Card key={plan.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full mb-3">
                      {(plan.insurance_types as any)?.name}
                    </span>
                    <CardTitle className="text-xl">{plan.provider_name}</CardTitle>
                  </div>
                  <Checkbox
                    checked={compareList.includes(plan.id)}
                    onCheckedChange={() => handleCompareToggle(plan.id)}
                    className="mt-1"
                  />
                </div>
                <CardDescription>
                  {plan.coverage_amount ? (
                    <span className="flex items-center gap-1 text-lg font-semibold text-gray-900">
                      <Shield className="h-4 w-4" />
                      ₹{plan.coverage_amount.toLocaleString()} Coverage
                    </span>
                  ) : (
                    <span className="text-gray-500">Comprehensive Coverage</span>
                  )}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="mb-4 p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                  <div className="text-sm text-gray-600 mb-1">Starting from</div>
                  <div className="text-3xl font-bold text-purple-900">
                    ₹{plan.premium.toLocaleString()}
                    <span className="text-sm font-normal text-gray-600">/year</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-gray-700 mb-3">Key Benefits:</div>
                  {plan.benefits.slice(0, 4).map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                  {plan.benefits.length > 4 && (
                    <div className="text-sm text-purple-600 font-medium">
                      +{plan.benefits.length - 4} more benefits
                    </div>
                  )}
                </div>
              </CardContent>

              <CardFooter className="flex gap-2">
                <Link href={`/quote?plan=${plan.id}`} className="flex-1">
                  <Button className="w-full">
                    Get Quote
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleCompareToggle(plan.id)}
                  className={compareList.includes(plan.id) ? 'bg-purple-50 border-purple-300' : ''}
                >
                  <TrendingUp className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Sticky Compare Bar for Mobile */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 md:hidden z-40">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium">
              {compareList.length}/4 plans selected
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={clearCompare}>
                Clear
              </Button>
              <Link href={`/compare?ids=${compareList.join(',')}`}>
                <Button size="sm">
                  Compare
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

