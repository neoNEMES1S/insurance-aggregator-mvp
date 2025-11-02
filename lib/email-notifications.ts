import { supabase } from './supabase'

/**
 * Send email notification for quote request
 * This is a client-side wrapper for the Supabase Edge Function
 */
export async function sendQuoteEmail(quoteId: number, type: 'quote_requested' | 'quote_approved') {
  try {
    const { data, error } = await supabase.functions.invoke('send-quote-email', {
      body: {
        quoteId,
        type,
      },
    })

    if (error) {
      console.error('Error sending email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Error invoking email function:', error)
    return { success: false, error }
  }
}

/**
 * Send payment confirmation email
 */
export async function sendPaymentEmail(paymentId: number) {
  try {
    const { data, error } = await supabase.functions.invoke('send-payment-email', {
      body: {
        paymentId,
      },
    })

    if (error) {
      console.error('Error sending payment email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Error invoking payment email function:', error)
    return { success: false, error }
  }
}

