# LinkedIn Humbler

LinkedIn Humbler is a web application that analyzes LinkedIn profiles with a humorous and sarcastic tone, highlighting the exaggerated corporate language and self-promotion typical of these profiles.

![image](https://github.com/user-attachments/assets/84c5271a-3546-45f1-9e20-08860fd4d33d)

Demo: https://humilhador-de-linkedin.vercel.app/

## Features

- Upload LinkedIn profile PDFs for analysis
- Receive a humorous, sarcastic breakdown of the profile
- View detailed analysis with highlights of corporate jargon
- Share results with others

## Technology Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: OpenRouter with Quasar Alpha model
- **Storage**: Supabase for file storage and metadata
- **PDF Processing**: PDF extraction and conversion utilities

## Getting Started

First, set up your environment variables in a `.env.local` file:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL_NAME=your_openrouter_model_name
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
NEXT_PUBLIC_SITE_URL=your_site_url
```

Then, install dependencies and run the development server:

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## How It Works

1. Users upload a LinkedIn profile PDF
2. The system extracts text content from the PDF
3. The AI analyzes the profile and generates a humorous, sarcastic response
4. Results are stored in Supabase for future reference
5. Users can view and share their analysis

## Project Structure

- `pages/index.tsx`: Main landing page with upload functionality
- `pages/results/[id].tsx`: Results page showing the analysis
- `pages/api/analyze-profile.ts`: API endpoint for profile analysis
- `services/ai/openRouterService.ts`: AI service using OpenRouter with Quasar Alpha
- `services/pdf/pdfService.ts`: PDF processing utilities
- `services/storage/supabaseService.ts`: Supabase storage integration

## Deployment

The application is designed to be deployed on Vercel:

```bash
npm run build
vercel --prod
```

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
