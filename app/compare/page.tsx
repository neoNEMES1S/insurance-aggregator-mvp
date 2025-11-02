'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { InsurancePlan } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'
import { CheckCircle, X, Shield, ArrowLeft } from 'lucide-react'

export default function ComparePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const idsParam = searchParams.get('ids')
  
  const [plans, setPlans] = useState<InsurancePlan[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    if (idsParam) {
      fetchPlans(idsParam)
    } else {
      setLoading(false)
    }
  }, [idsParam])

  const fetchPlans = async (ids: string) => {
    try {
      const planIds = ids.split(',').map(id => parseInt(id)).filter(id => !isNaN(id))
      
      if (planIds.length === 0) {
        throw new Error('No valid plan IDs provided')
      }

      if (planIds.length > 4) {
        toast({
          title: 'Too Many Plans',
          description: 'You can compare up to 4 plans only',
          variant: 'destructive',
        })
        return
      }

      const { data, error } = await supabase
        .from('insurance_plans')
        .select(`
          *,
          insurance_types (
            id,
            name,
            description
          )
        `)
        .in('id', planIds)

      if (error) throw error

      setPlans(data || [])
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load plans for comparison',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const removePlan = (planId: number) => {
    const newPlans = plans.filter(p => p.id !== planId)
    setPlans(newPlans)
    
    if (newPlans.length === 0) {
      router.push('/plans')
    } else {
      const newIds = newPlans.map(p => p.id).join(',')
      router.push(`/compare?ids=${newIds}`)
    }
  }

  const maxBenefits = Math.max(...plans.map(p => p.benefits.length))

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </div>
    )
  }

  if (plans.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">No Plans to Compare</h2>
          <p className="text-gray-600 mb-6">
            Select plans from the plans page to compare them side-by-side
          </p>
          <Link href="/plans">
            <Button>
              Browse Plans
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/plans">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Plans
          </Button>
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Compare Plans</h1>
        <p className="text-gray-600">Side-by-side comparison of {plans.length} insurance plan{plans.length > 1 ? 's' : ''}</p>
      </div>

      {/* Mobile View - Stacked Cards */}
      <div className="block lg:hidden space-y-6">
        {plans.map((plan) => (
          <Card key={plan.id} className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={() => removePlan(plan.id)}
            >
              <X className="h-4 w-4" />
            </Button>
            
            <CardHeader>
              <span className="inline-block w-fit px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full mb-2">
                {(plan.insurance_types as any)?.name}
              </span>
              <CardTitle className="text-xl">{plan.provider_name}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <div className="text-sm text-gray-600 mb-1">Premium</div>
                <div className="text-2xl font-bold text-purple-900">
                  ₹{plan.premium.toLocaleString()}/year
                </div>
              </div>

              <div>
                <div className="font-semibold mb-2">Coverage</div>
                <div className="text-lg">
                  {plan.coverage_amount ? `₹${plan.coverage_amount.toLocaleString()}` : 'Comprehensive'}
                </div>
              </div>

              <div>
                <div className="font-semibold mb-3">Benefits</div>
                <div className="space-y-2">
                  {plan.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href={`/quote?plan=${plan.id}`} className="block">
                <Button className="w-full">Get Quote</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop View - Comparison Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-4 text-left bg-gray-50 border-b font-semibold w-48">Feature</th>
              {plans.map((plan) => (
                <th key={plan.id} className="p-4 border-b border-l min-w-[250px] relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => removePlan(plan.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <div className="space-y-2 pt-8">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                      {(plan.insurance_types as any)?.name}
                    </span>
                    <div className="font-bold text-lg">{plan.provider_name}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-purple-50">
              <td className="p-4 font-semibold border-b">Premium (per year)</td>
              {plans.map((plan) => (
                <td key={plan.id} className="p-4 border-b border-l text-center">
                  <div className="text-2xl font-bold text-purple-900">
                    ₹{plan.premium.toLocaleString()}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold border-b bg-gray-50">Coverage Amount</td>
              {plans.map((plan) => (
                <td key={plan.id} className="p-4 border-b border-l text-center">
                  <div className="text-lg font-semibold">
                    {plan.coverage_amount ? `₹${plan.coverage_amount.toLocaleString()}` : 'Comprehensive'}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold border-b bg-gray-50">Number of Benefits</td>
              {plans.map((plan) => (
                <td key={plan.id} className="p-4 border-b border-l text-center">
                  <div className="text-lg font-semibold">{plan.benefits.length} benefits</div>
                </td>
              ))}
            </tr>

            <tr>
              <td colSpan={plans.length + 1} className="p-4 bg-gray-100 font-semibold border-b">
                Benefits Comparison
              </td>
            </tr>

            {Array.from({ length: maxBenefits }).map((_, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                <td className="p-4 border-b text-sm text-gray-600">Benefit {idx + 1}</td>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 border-b border-l">
                    {plan.benefits[idx] ? (
                      <div className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{plan.benefits[idx]}</span>
                      </div>
                    ) : (
                      <div className="text-center text-gray-400">-</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}

            <tr>
              <td className="p-4 bg-gray-50"></td>
              {plans.map((plan) => (
                <td key={plan.id} className="p-4 border-l">
                  <Link href={`/quote?plan=${plan.id}`}>
                    <Button className="w-full">Get Quote</Button>
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 text-center">
        <Link href="/plans">
          <Button variant="outline">
            Compare More Plans
          </Button>
        </Link>
      </div>
    </div>
  )
}

