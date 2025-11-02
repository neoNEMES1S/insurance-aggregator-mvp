export interface InsuranceType {
  id: number
  name: string
  description: string | null
  created_at: string
}

export interface InsurancePlan {
  id: number
  type_id: number
  provider_name: string
  coverage_amount: number | null
  premium: number
  benefits: string[]
  created_at: string
  insurance_types?: InsuranceType
}

export interface Quote {
  id: number
  user_id: string
  plan_id: number
  input_data: Record<string, any>
  premium_value: number
  status: 'requested' | 'approved' | 'rejected'
  created_at: string
  insurance_plans?: InsurancePlan
}

export interface Payment {
  id: number
  user_id: string
  plan_id: number
  amount: number
  transaction_id: string | null
  status: 'pending' | 'completed' | 'failed'
  created_at: string
}

export interface KYCRecord {
  id: number
  user_id: string
  doc_type: string
  doc_url: string
  verified: boolean
  created_at: string
}

export interface User {
  id: string
  email: string
  user_metadata: {
    role?: 'user' | 'admin'
    full_name?: string
  }
}

