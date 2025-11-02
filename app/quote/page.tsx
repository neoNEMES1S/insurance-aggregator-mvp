'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { InsurancePlan } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'
import { calculatePremium } from '@/lib/premium-calculator'
import Link from 'next/link'
import { Shield, ArrowLeft, CheckCircle } from 'lucide-react'

export default function QuotePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const planId = searchParams.get('plan')
  const { user } = useAuth()
  const { toast } = useToast()

  const [plan, setPlan] = useState<InsurancePlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [calculatedPremium, setCalculatedPremium] = useState<number | null>(null)

  // Form inputs
  const [age, setAge] = useState('')
  const [coverageAmount, setCoverageAmount] = useState('')
  const [tenure, setTenure] = useState('10')
  const [vehicleAge, setVehicleAge] = useState('')
  const [duration, setDuration] = useState('7')
  const [occupation, setOccupation] = useState('')
  const [preExistingConditions, setPreExistingConditions] = useState(false)
  const [smoker, setSmoker] = useState(false)

  useEffect(() => {
    if (planId) {
      fetchPlan(parseInt(planId))
    } else {
      setLoading(false)
    }
  }, [planId])

  const fetchPlan = async (id: number) => {
    try {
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
        .eq('id', id)
        .single()

      if (error) throw error

      setPlan(data)
      setCoverageAmount(data.coverage_amount?.toString() || '500000')
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load insurance plan',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleCalculate = () => {
    if (!plan) return

    const insuranceType = (plan.insurance_types as any)?.name || ''
    
    const inputs = {
      age: age ? parseInt(age) : undefined,
      coverageAmount: coverageAmount ? parseInt(coverageAmount) : undefined,
      tenure: tenure ? parseInt(tenure) : undefined,
      vehicleAge: vehicleAge ? parseInt(vehicleAge) : undefined,
      duration: duration ? parseInt(duration) : undefined,
      occupation,
      preExistingConditions,
      smoker,
    }

    const premium = calculatePremium(plan.premium, insuranceType, inputs)
    setCalculatedPremium(premium)
  }

  const handleSubmitQuote = async () => {
    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to request a quote',
        variant: 'destructive',
      })
      router.push('/login')
      return
    }

    if (!calculatedPremium) {
      toast({
        title: 'Calculate Premium First',
        description: 'Please calculate the premium before submitting',
        variant: 'destructive',
      })
      return
    }

    setSubmitting(true)

    try {
      const inputData = {
        age: age ? parseInt(age) : null,
        coverageAmount: coverageAmount ? parseInt(coverageAmount) : null,
        tenure: tenure ? parseInt(tenure) : null,
        vehicleAge: vehicleAge ? parseInt(vehicleAge) : null,
        duration: duration ? parseInt(duration) : null,
        occupation,
        preExistingConditions,
        smoker,
        // Store user info as fallback for admin view
        userEmail: user.email,
        userName: user.user_metadata?.full_name || user.email?.split('@')[0],
      }

      const { data, error } = await supabase
        .from('quotes')
        .insert({
          user_id: user.id,
          plan_id: plan!.id,
          input_data: inputData,
          premium_value: calculatedPremium,
          status: 'requested',
        })
        .select()
        .single()

      if (error) throw error

      toast({
        title: 'Quote Requested!',
        description: 'Your quote has been submitted successfully. We will contact you soon.',
      })

      router.push('/dashboard')
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit quote',
        variant: 'destructive',
      })
    } finally {
      setSubmitting(false)
    }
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

  if (!plan) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">Plan Not Found</h2>
          <p className="text-gray-600 mb-6">
            The insurance plan you're looking for doesn't exist
          </p>
          <Link href="/plans">
            <Button>Browse Plans</Button>
          </Link>
        </div>
      </div>
    )
  }

  const insuranceType = (plan.insurance_types as any)?.name || ''

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/plans">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Plans
        </Button>
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Plan Details */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <span className="inline-block w-fit px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full mb-2">
                {insuranceType}
              </span>
              <CardTitle>{plan.provider_name}</CardTitle>
              <CardDescription>
                Base Premium: ₹{plan.premium.toLocaleString()}/year
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-6">
                <div className="font-semibold mb-3">Key Benefits:</div>
                {plan.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {calculatedPremium && (
                <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                  <div className="text-sm text-gray-600 mb-1">Your Premium</div>
                  <div className="text-3xl font-bold text-purple-900">
                    ₹{calculatedPremium.toLocaleString()}
                    <span className="text-sm font-normal text-gray-600">/year</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quote Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Get Your Personalized Quote</CardTitle>
              <CardDescription>
                Fill in your details to calculate the premium
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleCalculate(); }}>
                {/* Common Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Your Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="e.g., 30"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required
                      min="18"
                      max="100"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverage">Coverage Amount (₹) *</Label>
                    <Input
                      id="coverage"
                      type="number"
                      placeholder="e.g., 500000"
                      value={coverageAmount}
                      onChange={(e) => setCoverageAmount(e.target.value)}
                      required
                      min="100000"
                    />
                  </div>
                </div>

                {/* Health Insurance Specific */}
                {insuranceType.toLowerCase() === 'health' && (
                  <>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="preExisting"
                        checked={preExistingConditions}
                        onCheckedChange={(checked) => setPreExistingConditions(checked as boolean)}
                      />
                      <Label htmlFor="preExisting" className="font-normal cursor-pointer">
                        I have pre-existing medical conditions
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="smoker"
                        checked={smoker}
                        onCheckedChange={(checked) => setSmoker(checked as boolean)}
                      />
                      <Label htmlFor="smoker" className="font-normal cursor-pointer">
                        I am a smoker
                      </Label>
                    </div>
                  </>
                )}

                {/* Motor Insurance Specific */}
                {insuranceType.toLowerCase() === 'motor' && (
                  <div className="space-y-2">
                    <Label htmlFor="vehicleAge">Vehicle Age (years) *</Label>
                    <Input
                      id="vehicleAge"
                      type="number"
                      placeholder="e.g., 3"
                      value={vehicleAge}
                      onChange={(e) => setVehicleAge(e.target.value)}
                      required
                      min="0"
                      max="20"
                    />
                  </div>
                )}

                {/* Life Insurance Specific */}
                {insuranceType.toLowerCase() === 'life' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="tenure">Policy Tenure (years) *</Label>
                        <Select value={tenure} onValueChange={setTenure}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10">10 years</SelectItem>
                            <SelectItem value="15">15 years</SelectItem>
                            <SelectItem value="20">20 years</SelectItem>
                            <SelectItem value="25">25 years</SelectItem>
                            <SelectItem value="30">30 years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="occupation">Occupation *</Label>
                        <Select value={occupation} onValueChange={setOccupation}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select occupation" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="office">Office Worker</SelectItem>
                            <SelectItem value="business">Business Owner</SelectItem>
                            <SelectItem value="professional">Professional</SelectItem>
                            <SelectItem value="driver">Driver</SelectItem>
                            <SelectItem value="construction">Construction</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="smokerLife"
                        checked={smoker}
                        onCheckedChange={(checked) => setSmoker(checked as boolean)}
                      />
                      <Label htmlFor="smokerLife" className="font-normal cursor-pointer">
                        I am a smoker
                      </Label>
                    </div>
                  </>
                )}

                {/* Travel Insurance Specific */}
                {insuranceType.toLowerCase() === 'travel' && (
                  <div className="space-y-2">
                    <Label htmlFor="duration">Trip Duration (days) *</Label>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="e.g., 7"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      required
                      min="1"
                      max="365"
                    />
                  </div>
                )}

                <div className="flex gap-3">
                  <Button type="submit" variant="outline" className="flex-1">
                    Calculate Premium
                  </Button>
                  {calculatedPremium && (
                    <Button
                      type="button"
                      onClick={handleSubmitQuote}
                      disabled={submitting}
                      className="flex-1"
                    >
                      {submitting ? 'Submitting...' : 'Request Quote'}
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

