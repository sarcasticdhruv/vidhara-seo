# SEO Compass AI - Frontend

A modern React application for managing SEO prospecting campaigns with AI-powered features.

## Features

- 🚀 **Campaign Management**: Create, manage, and monitor SEO prospecting campaigns
- 📊 **Analytics Dashboard**: Real-time insights and performance metrics  
- 🤖 **AI Integration**: Automated prospect enrichment and email personalization
- 📧 **Email Templates**: Customizable templates with variable substitution
- 👥 **Prospect Management**: Import, organize, and track prospects
- 🔄 **Follow-up Automation**: Automated follow-up sequences
- 📈 **Performance Tracking**: Open rates, click rates, and conversion metrics

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom components
- **UI Components**: Radix UI primitives with shadcn/ui
- **State Management**: TanStack Query (React Query)
- **Build Tool**: Vite
- **Icons**: Lucide React

## Backend Integration

This frontend connects to a Python FastAPI backend with comprehensive API endpoints for:

### Authentication
- User registration and login
- JWT token management
- Session handling

### Campaigns
- CRUD operations
- Prospect management
- Email tracking
- Performance analytics

### Dashboard
- Real-time statistics
- Performance metrics
- Activity timelines

### Templates & AI
- Email template management
- AI-powered personalization
- Automated sequences

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env`:
   ```
   REACT_APP_API_URL=http://localhost:8000
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/     # UI components
├── contexts/      # React contexts
├── hooks/         # Custom hooks
├── lib/          # API services
├── pages/        # Page components
└── App.tsx       # Main app
```
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/11cc422d-c83e-4376-b24e-3c1ab382c5bd) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
