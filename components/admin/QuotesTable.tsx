'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Quote } from '@/types'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { CheckCircle, XCircle, Clock, Eye, User, Mail, Calendar } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface QuoteWithUser extends Quote {
  user?: {
    email: string
    raw_user_meta_data?: {
      full_name?: string
    }
  }
}

function QuoteDetailsContent({ 
  quote, 
  onStatusUpdate,
  onClose
}: { 
  quote: QuoteWithUser
  onStatusUpdate: (quoteId: number, status: 'approved' | 'rejected') => void
  onClose: () => void
}) {
  const inputData = quote.input_data || {}
  const insuranceType = (quote.insurance_plans as any)?.insurance_types?.name || ''

  const handleAction = async (status: 'approved' | 'rejected') => {
    await onStatusUpdate(quote.id, status)
    onClose()
  }

  return (
    <div className="space-y-6">
      {/* User Information */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
          <User className="h-5 w-5 text-blue-600" />
          User Information
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-gray-600">Full Name:</span>
            <p className="font-medium">{quote.user?.raw_user_meta_data?.full_name || 'N/A'}</p>
          </div>
          <div>
            <span className="text-gray-600">Email:</span>
            <p className="font-medium">{quote.user?.email || 'N/A'}</p>
          </div>
          <div>
            <span className="text-gray-600">User ID:</span>
            <p className="font-mono text-xs">{quote.user_id}</p>
          </div>
          <div>
            <span className="text-gray-600">Quote Date:</span>
            <p className="font-medium">
              {new Date(quote.created_at).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Plan Information */}
      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-lg mb-3">Insurance Plan Details</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-gray-600">Provider:</span>
            <p className="font-medium">{(quote.insurance_plans as any)?.provider_name}</p>
          </div>
          <div>
            <span className="text-gray-600">Type:</span>
            <p className="font-medium">
              <span className="inline-block px-2 py-1 bg-purple-200 text-purple-800 rounded-full text-xs">
                {insuranceType}
              </span>
            </p>
          </div>
          <div>
            <span className="text-gray-600">Base Premium:</span>
            <p className="font-medium">₹{(quote.insurance_plans as any)?.premium.toLocaleString()}</p>
          </div>
          <div>
            <span className="text-gray-600">Calculated Premium:</span>
            <p className="font-bold text-purple-600 text-lg">₹{quote.premium_value.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Customer Input Data */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-lg mb-3">Customer Details & Requirements</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {inputData.age && (
            <div>
              <span className="text-gray-600">Age:</span>
              <p className="font-medium">{inputData.age} years</p>
            </div>
          )}
          {inputData.coverageAmount && (
            <div>
              <span className="text-gray-600">Coverage Amount:</span>
              <p className="font-medium">₹{parseInt(inputData.coverageAmount).toLocaleString()}</p>
            </div>
          )}
          {inputData.tenure && (
            <div>
              <span className="text-gray-600">Policy Tenure:</span>
              <p className="font-medium">{inputData.tenure} years</p>
            </div>
          )}
          {inputData.vehicleAge && (
            <div>
              <span className="text-gray-600">Vehicle Age:</span>
              <p className="font-medium">{inputData.vehicleAge} years</p>
            </div>
          )}
          {inputData.duration && (
            <div>
              <span className="text-gray-600">Trip Duration:</span>
              <p className="font-medium">{inputData.duration} days</p>
            </div>
          )}
          {inputData.occupation && (
            <div>
              <span className="text-gray-600">Occupation:</span>
              <p className="font-medium capitalize">{inputData.occupation}</p>
            </div>
          )}
          {inputData.preExistingConditions !== undefined && (
            <div>
              <span className="text-gray-600">Pre-existing Conditions:</span>
              <p className="font-medium">
                {inputData.preExistingConditions ? (
                  <span className="text-orange-600">Yes</span>
                ) : (
                  <span className="text-green-600">No</span>
                )}
              </p>
            </div>
          )}
          {inputData.smoker !== undefined && (
            <div>
              <span className="text-gray-600">Smoker:</span>
              <p className="font-medium">
                {inputData.smoker ? (
                  <span className="text-orange-600">Yes</span>
                ) : (
                  <span className="text-green-600">No</span>
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Status and Actions */}
      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <span className="text-sm text-gray-600">Current Status:</span>
          <span
            className={`ml-2 inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full ${
              quote.status === 'approved'
                ? 'bg-green-100 text-green-800'
                : quote.status === 'rejected'
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            {quote.status === 'approved' && <CheckCircle className="h-4 w-4" />}
            {quote.status === 'rejected' && <XCircle className="h-4 w-4" />}
            {quote.status === 'requested' && <Clock className="h-4 w-4" />}
            {quote.status}
          </span>
        </div>
        {quote.status === 'requested' && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="text-red-600 border-red-300 hover:bg-red-50"
              onClick={() => handleAction('rejected')}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Reject Quote
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={() => handleAction('approved')}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve Quote
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export function QuotesTable({ onUpdate }: { onUpdate: () => void }) {
  const [quotes, setQuotes] = useState<QuoteWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedQuote, setSelectedQuote] = useState<QuoteWithUser | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    fetchQuotes()
  }, [])

  const fetchQuotes = async () => {
    try {
      // Fetch quotes with plan details
      const { data: quotesData, error: quotesError } = await supabase
        .from('quotes')
        .select(`
          *,
          insurance_plans (
            id,
            provider_name,
            premium,
            insurance_types (
              name
            )
          )
        `)
        .order('created_at', { ascending: false })
        .limit(50)

      if (quotesError) throw quotesError

      // Fetch user details for each unique user_id
      const uniqueUserIds = [...new Set((quotesData || []).map(q => q.user_id))]
      const usersMap = new Map()

      // Get current user's session to access auth
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session) {
        // Use RPC function to get user emails (we'll create this)
        try {
          const { data: usersData } = await supabase.rpc('get_users_info', { 
            user_ids: uniqueUserIds 
          })
          
          if (usersData) {
            usersData.forEach((user: any) => {
              usersMap.set(user.id, {
                email: user.email,
                raw_user_meta_data: user.raw_user_meta_data
              })
            })
          }
        } catch (rpcError) {
          // If RPC doesn't exist yet, try direct query or fallback
          console.warn('RPC function not available, using input_data fallback')
        }
      }

      // Map quotes with user data
      const quotesWithUsers = quotesData.map(quote => ({
        ...quote,
        user: usersMap.get(quote.user_id) || {
          email: quote.input_data?.userEmail || 'Unknown',
          raw_user_meta_data: {
            full_name: quote.input_data?.userName || 'Unknown User'
          }
        }
      }))

      setQuotes(quotesWithUsers)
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

  const updateQuoteStatus = async (quoteId: number, status: 'approved' | 'rejected') => {
    try {
      const { error } = await supabase
        .from('quotes')
        .update({ status })
        .eq('id', quoteId)

      if (error) throw error

      toast({
        title: 'Success',
        description: `Quote ${status} successfully`,
      })

      fetchQuotes()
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

  if (quotes.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No quotes found
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4 font-semibold">ID</th>
              <th className="text-left p-4 font-semibold">User</th>
              <th className="text-left p-4 font-semibold">Plan</th>
              <th className="text-left p-4 font-semibold">Type</th>
              <th className="text-left p-4 font-semibold">Premium</th>
              <th className="text-left p-4 font-semibold">Status</th>
              <th className="text-left p-4 font-semibold">Date</th>
              <th className="text-left p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{quote.id}</td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">
                      {quote.user?.raw_user_meta_data?.full_name || 'Unknown'}
                    </span>
                    <span className="text-xs text-gray-500">{quote.user?.email}</span>
                  </div>
                </td>
                <td className="p-4 font-medium">{(quote.insurance_plans as any)?.provider_name}</td>
                <td className="p-4">
                  <span className="inline-block px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                    {(quote.insurance_plans as any)?.insurance_types?.name}
                  </span>
                </td>
                <td className="p-4">₹{quote.premium_value.toLocaleString()}</td>
                <td className="p-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                      quote.status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : quote.status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {quote.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                    {quote.status === 'rejected' && <XCircle className="h-3 w-3" />}
                    {quote.status === 'requested' && <Clock className="h-3 w-3" />}
                    {quote.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-600">
                  {new Date(quote.created_at).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedQuote(quote)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Quote Details #{quote.id}</DialogTitle>
                          <DialogDescription>
                            Review complete information before making a decision
                          </DialogDescription>
                        </DialogHeader>
                        {selectedQuote && selectedQuote.id === quote.id && (
                          <QuoteDetailsContent quote={selectedQuote} onStatusUpdate={updateQuoteStatus} onClose={() => setSelectedQuote(null)} />
                        )}
                      </DialogContent>
                    </Dialog>
                    {quote.status === 'requested' && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-green-600 border-green-300 hover:bg-green-50"
                          onClick={() => updateQuoteStatus(quote.id, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => updateQuoteStatus(quote.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

