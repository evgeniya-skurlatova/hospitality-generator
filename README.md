# Hospitality Landing Page Generator

AI-powered landing page brief and HTML page generator for boutique hotels, villas & resorts.

## What it does

Fill in a short form about your property and get, in about a minute:

- **Landing page brief**: page structure, headlines, body copy and CTAs for each section, SEO block (title, meta description, H1, keywords, schema type) and photo direction
- **HTML landing page**: a complete single-file page in one of 17 design styles, in 6 languages

## Live app

[hospitality-generator.vercel.app](https://hospitality-generator.vercel.app)

## How to use

1. Open the app
2. Enter your [OpenAI API key](https://platform.openai.com/api-keys). It stays in your browser and is sent directly to OpenAI, never to our server
3. Fill in your property details and click **Generate**

## Plans

| Plan    | Price  | Generations |
|---------|--------|-------------|
| Free    | $0     | 3 total     |
| Starter | $19/mo | 30 / month  |
| Pro     | $49/mo | Unlimited   |

All paid plans include the brief, the HTML page, PDF export and all languages.

Payments are processed by [Paddle.com](https://www.paddle.com), our Merchant of Record.

- [Terms of Service](https://fortune-thailand.com/ai-generator-terms/)
- [Refund Policy](https://fortune-thailand.com/ai-generator-refund-policy/)
- [Privacy Policy](https://fortune-thailand.com/ai-generator-privacy-policy/)

## Tech stack

- Vanilla HTML / CSS / JavaScript
- OpenAI API (GPT-4o mini), called from the browser with the user's own key
- Paddle Billing for subscriptions
- Vercel static hosting + serverless functions in `/api` that confirm payments with the Paddle API

## Deployment

Deployed on Vercel. The serverless functions need one environment variable:

- `PADDLE_API_KEY`: a Paddle server-side API key with read access to transactions, subscriptions and customers (set in Vercel → Settings → Environment Variables, never in code)

## License

MIT · © 2026 Fortune International Thailand Co., Ltd.
