# Supabase Edge Functions

This directory contains Supabase Edge Functions for handling background tasks and notifications.

## Available Functions

### 1. send-quote-email

Sends email notifications when quotes are created or approved.

**Trigger Events:**
- Quote requested
- Quote approved
- Payment completed

## Setup Instructions

### Prerequisites

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link to your project:
```bash
supabase link --project-ref your-project-ref
```

### Deploy Edge Functions

Deploy the email function:
```bash
supabase functions deploy send-quote-email
```

### Set Environment Variables

Set required secrets for the function:
```bash
supabase secrets set SUPABASE_URL=your_supabase_url
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
supabase secrets set APP_URL=https://your-app-url.com
```

If using Resend for email (recommended):
```bash
supabase secrets set RESEND_API_KEY=your_resend_api_key
```

### Integrate with Application

Call the edge function from your application when needed:

```typescript
// After creating a quote
const { data, error } = await supabase.functions.invoke('send-quote-email', {
  body: {
    quoteId: quote.id,
    type: 'quote_requested'
  }
})
```

### Setup Database Triggers (Optional)

You can automatically trigger email functions using database triggers:

```sql
-- Create a trigger function
CREATE OR REPLACE FUNCTION notify_quote_created()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url:='https://your-project-ref.supabase.co/functions/v1/send-quote-email',
    headers:='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_ANON_KEY"}'::jsonb,
    body:=json_build_object('quoteId', NEW.id, 'type', 'quote_requested')::jsonb
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to quotes table
CREATE TRIGGER on_quote_created
  AFTER INSERT ON quotes
  FOR EACH ROW
  EXECUTE FUNCTION notify_quote_created();
```

## Email Service Options

### Option 1: Supabase Built-in Email (Limited)
- Free with Supabase
- Limited to auth-related emails
- Configure in Supabase Dashboard > Authentication > Email Templates

### Option 2: Resend (Recommended)
- Modern, developer-friendly
- Free tier: 100 emails/day
- Easy API integration
- Sign up at: https://resend.com

### Option 3: SendGrid
- Generous free tier
- Well-established service
- Sign up at: https://sendgrid.com

### Option 4: AWS SES
- Pay-as-you-go pricing
- Highly scalable
- Requires AWS account

## Testing Edge Functions Locally

Run functions locally for testing:

```bash
supabase functions serve send-quote-email
```

Test with curl:
```bash
curl -i --location --request POST 'http://localhost:54321/functions/v1/send-quote-email' \
  --header 'Authorization: Bearer YOUR_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{"quoteId": 1, "type": "quote_requested"}'
```

## Monitoring

View function logs in Supabase Dashboard:
1. Go to Edge Functions
2. Select your function
3. View logs and metrics

Or use CLI:
```bash
supabase functions logs send-quote-email
```

## Troubleshooting

### Function not triggering
- Check function deployment status
- Verify environment variables are set
- Check function logs for errors

### Emails not sending
- Verify email service API key is correct
- Check email service quota/limits
- Verify sender email is verified (for most services)
- Check spam folder

### CORS errors
- Ensure CORS headers are properly set in function
- Check if function URL is whitelisted in your app

## Best Practices

1. **Use Environment Variables**: Never hardcode API keys
2. **Error Handling**: Always wrap in try-catch blocks
3. **Rate Limiting**: Implement rate limiting for production
4. **Email Templates**: Use proper HTML templates with styling
5. **Logging**: Log all email attempts for debugging
6. **Testing**: Test thoroughly before deploying to production

## Future Enhancements

- [ ] Add email templates library
- [ ] Implement email queue system
- [ ] Add retry logic for failed sends
- [ ] Create SMS notification function
- [ ] Add WhatsApp notification support
- [ ] Implement email tracking/analytics

