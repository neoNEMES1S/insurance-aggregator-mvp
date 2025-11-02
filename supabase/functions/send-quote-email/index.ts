// Follow this setup guide: https://supabase.com/docs/guides/functions
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { quoteId, type } = await req.json()

    // Initialize Supabase client
    const supabaseUrl = Denv.get('SUPABASE_URL')!
    const supabaseKey = Denv.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch quote details
    const { data: quote, error: quoteError } = await supabase
      .from('quotes')
      .select(`
        *,
        insurance_plans (
          provider_name,
          insurance_types (name)
        )
      `)
      .eq('id', quoteId)
      .single()

    if (quoteError) throw quoteError

    // Fetch user details
    const { data: { user }, error: userError } = await supabase.auth.admin.getUserById(quote.user_id)
    if (userError) throw userError

    // Compose email based on type
    let subject = ''
    let body = ''

    if (type === 'quote_requested') {
      subject = `Quote Request Received - ${quote.insurance_plans.provider_name}`
      body = `
        <h2>Quote Request Received</h2>
        <p>Dear ${user.user_metadata?.full_name || 'Valued Customer'},</p>
        <p>Thank you for your interest in <strong>${quote.insurance_plans.provider_name}</strong>.</p>
        <p><strong>Quote Details:</strong></p>
        <ul>
          <li>Plan Type: ${quote.insurance_plans.insurance_types.name}</li>
          <li>Provider: ${quote.insurance_plans.provider_name}</li>
          <li>Estimated Premium: ₹${quote.premium_value.toLocaleString()}/year</li>
          <li>Status: ${quote.status}</li>
        </ul>
        <p>Our team will review your request and get back to you shortly.</p>
        <p>Best regards,<br/>AgunaSolutions Team</p>
      `
    } else if (type === 'quote_approved') {
      subject = `Quote Approved - ${quote.insurance_plans.provider_name}`
      body = `
        <h2>Congratulations! Your Quote Has Been Approved</h2>
        <p>Dear ${user.user_metadata?.full_name || 'Valued Customer'},</p>
        <p>Great news! Your quote for <strong>${quote.insurance_plans.provider_name}</strong> has been approved.</p>
        <p><strong>Approved Quote Details:</strong></p>
        <ul>
          <li>Plan Type: ${quote.insurance_plans.insurance_types.name}</li>
          <li>Provider: ${quote.insurance_plans.provider_name}</li>
          <li>Premium: ₹${quote.premium_value.toLocaleString()}/year</li>
        </ul>
        <p>You can now proceed with the payment to activate your policy.</p>
        <p><a href="${Denv.get('APP_URL')}/dashboard" style="background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">View in Dashboard</a></p>
        <p>Best regards,<br/>AgunaSolutions Team</p>
      `
    }

    // Send email using Supabase Auth (uses your SMTP settings)
    // Note: You need to configure SMTP in Supabase dashboard for this to work
    // For now, we'll just log the email (in production, use a proper email service)
    
    console.log('Email would be sent to:', user.email)
    console.log('Subject:', subject)
    console.log('Body:', body)

    // In production, integrate with a service like Resend, SendGrid, or AWS SES
    // Example with Resend:
    // const resendApiKey = Denv.get('RESEND_API_KEY')
    // const res = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${resendApiKey}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: 'noreply@agunasolutions.com',
    //     to: user.email,
    //     subject: subject,
    //     html: body,
    //   }),
    // })

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email notification logged (configure SMTP or email service for actual sending)' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})

