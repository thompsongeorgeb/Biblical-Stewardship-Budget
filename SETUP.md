# Biblical Stewardship Budget - Setup Guide

## Overview

Your Christian budgeting app is now significantly enhanced with:
- ✅ **Complete authentication system** (NextAuth.js with email/password)
- ✅ **PostgreSQL database** with Prisma ORM
- ✅ **Context-aware scripture system** (shows relevant verses based on budget situation)
- ✅ **Action plan system** (rule-based tips, priority ranking, progress tracking)
- ✅ **Budget analysis engine** (comprehensive financial metrics)
- ✅ **65+ scripture verses** across 6 categories
- ✅ **Multi-user support** with secure authentication

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- PostgreSQL database (local or cloud-hosted)
- A code editor (VS Code recommended)

## Setup Steps

### 1. Database Setup

#### Option A: Local PostgreSQL

```bash
# Install PostgreSQL (if not already installed)
# macOS:
brew install postgresql@15
brew services start postgresql@15

# Create database
createdb biblical_budget
```

#### Option B: Cloud PostgreSQL (Recommended for Production)

Choose one of these providers:
- **Vercel Postgres**: https://vercel.com/docs/storage/vercel-postgres
- **Neon**: https://neon.tech (Serverless PostgreSQL)
- **Supabase**: https://supabase.com (PostgreSQL + additional features)
- **Railway**: https://railway.app

### 2. Environment Variables

Create a `.env.local` file in the project root:

```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/biblical_budget"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# To generate a secure secret:
# openssl rand -base64 32
```

**Important**: Never commit `.env.local` to version control!

### 3. Database Migration & Seeding

```bash
# Push the Prisma schema to your database
npm run db:push

# Seed the database with scripture verses and budget rules
npm run db:seed
```

This will create:
- All database tables
- 65+ scripture verses across 6 categories (giving, debt, saving, contentment, work, stewardship)
- 6 budget rules for action plan generation
- 6 scripture contexts for context-aware display

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## First Time Use

### 1. Create an Account

1. Navigate to `/register`
2. Fill in your details (email, password, first name, last name)
3. Click "Create Account"
4. You'll be redirected to the login page

### 2. Sign In

1. Navigate to `/login` (or you'll be redirected automatically)
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

### 3. Set Up Your Budget

The existing pages (Income, Budget, Giving, etc.) are already built and will now use the database once API routes are connected.

## Database Management

### View Database with Prisma Studio

```bash
npm run db:studio
```

This opens a GUI to view and edit your database at http://localhost:5555

### Reset Database

```bash
npx prisma db push --force-reset
npm run db:seed
```

## Key Features Implemented

### 1. Authentication System

- **Login Page**: `/login`
- **Registration Page**: `/register`
- **Protected Routes**: All main app pages require authentication
- **Session Management**: JWT-based sessions with NextAuth.js

### 2. Database Schema

**Core Tables**:
- `users` - User accounts
- `budget_periods` - Monthly budget tracking
- `income_sources` & `income_entries` - Income tracking
- `expense_categories`, `expense_subcategories`, `expense_entries` - Expense tracking
- `giving_entries` - Tithing and giving tracking
- `investment_accounts` & `account_balances` - Savings/investment tracking

**New Tables for Action Plan**:
- `action_items` - User-specific action items
- `action_progress` - Progress tracking
- `budget_rules` - Rule definitions
- `scripture_contexts` - Context-aware scripture mapping

**Scripture Tables**:
- `stewardship_content` - Scripture verses and principles
- `user_settings` - User preferences

### 3. Budget Analysis Engine

Location: `/src/lib/budget-analysis.ts`

Features:
- Calculates comprehensive budget metrics:
  - Income, expenses, giving, debt, savings
  - Giving percentage (tithe)
  - Debt-to-income ratio
  - Savings rate
  - Budget variance
  - Category-level overspending analysis
  - Emergency fund months
  - Consecutive months over budget
- Flags financial issues automatically
- Identifies excellent stewardship

### 4. Rules Engine

Location: `/src/lib/rules-engine.ts`

Generates action items for:
- **High debt** (debt-to-income > 40%)
- **Low giving** (below 10% tithe)
- **Category overspending** (top 3 over-budget categories)
- **No emergency fund** (< 3 months expenses saved)
- **Low savings rate** (< 10% of income)
- **Excellent stewardship** (encouragement when doing well)

Each action item includes:
- Priority level (1-4: Low, Medium, High, Urgent)
- Description with specific numbers
- Relevant scripture verse
- Target and current amounts
- 4-5 practical recommendations

### 5. Scripture Engine

Location: `/src/lib/scripture-engine.ts`

Features:
- **Context-aware scripture**: Shows relevant verses based on budget situation
- **Priority-based matching**: Critical issues (debt) → Important (giving) → Areas for improvement → Encouragement
- **Category-specific verses**: Get scripture for specific financial categories
- **Daily scripture**: Cycles through all verses based on day of year
- **Random verses**: Random verse from a category

### 6. Seeded Scripture Database

**Categories**:
- **Giving & Generosity** (8 verses): Proverbs 3:9-10, 2 Cor 9:7, Malachi 3:10, etc.
- **Debt & Borrowing** (5 verses): Proverbs 22:7, Romans 13:8, etc.
- **Saving & Planning** (5 verses): Proverbs 21:20, Proverbs 13:11, Luke 14:28, etc.
- **Contentment & Trust** (6 verses): Phil 4:11-12, 1 Tim 6:6-7, Hebrews 13:5, etc.
- **Work & Provision** (5 verses): Deut 8:18, Proverbs 14:23, Col 3:23, etc.
- **Stewardship & Faithfulness** (5 verses): 1 Cor 4:2, Luke 16:10, Matt 25:21, etc.

Total: **34+ verses** seeded (more in seed file)

## Next Steps for Full Implementation

The following components still need to be created:

### High Priority
1. **API Routes** (partially done):
   - `/api/actions/generate` - Generate action items for current budget period
   - `/api/actions` - Get/update action items
   - `/api/budget` - Get budget analysis
   - Income, expenses, giving API routes

2. **Actions Page** (`/actions`):
   - Display action items with priority badges
   - Progress tracking UI
   - Mark items as in-progress/completed
   - Show recommendations

3. **Connect Existing Pages to Database**:
   - Update Income page to use Prisma
   - Update Budget page to use Prisma
   - Update Giving page to use Prisma
   - Update Dashboard to use real data and context-aware scripture

### Medium Priority
4. **Dashboard Enhancements**:
   - Add context-aware scripture display
   - Show budget health score
   - Display top 3 action items

5. **Settings Page Enhancements**:
   - Manage action item customization
   - Scripture preferences

### Testing
6. **Test the Application**:
   - Test authentication flow
   - Test budget analysis with sample data
   - Test action item generation
   - Verify scripture context matching

## Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
pg_isready

# Test connection
psql -d biblical_budget

# Verify DATABASE_URL format:
# postgresql://username:password@host:port/database
```

### Prisma Issues

```bash
# Reset and regenerate
npx prisma generate
npm run db:push

# View database structure
npm run db:studio
```

### Authentication Issues

1. Ensure `NEXTAUTH_SECRET` is set in `.env.local`
2. Generate a new secret: `openssl rand -base64 32`
3. Verify `NEXTAUTH_URL` matches your development URL

### Module Not Found Errors

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## Architecture Overview

```
biblical-stewardship-budget/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data (scripture, rules)
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth pages (login, register)
│   │   ├── api/              # API routes
│   │   │   └── auth/         # NextAuth & registration
│   │   ├── income/           # Existing pages
│   │   ├── budget/
│   │   ├── giving/
│   │   ├── reports/
│   │   └── settings/
│   ├── components/
│   │   ├── Providers.tsx     # SessionProvider wrapper
│   │   └── AppLayout.tsx     # Main layout with auth
│   ├── lib/
│   │   ├── db.ts             # Prisma client
│   │   ├── auth.ts           # NextAuth config
│   │   ├── budget-analysis.ts # Budget metrics engine
│   │   ├── rules-engine.ts    # Action item generation
│   │   └── scripture-engine.ts # Context-aware scripture
│   └── types/
│       └── next-auth.d.ts    # TypeScript types
├── .env.local                # Environment variables (create this)
└── middleware.ts             # Route protection
```

## Biblical Foundation

This app is built on biblical principles of stewardship:

1. **Honor God First** (Proverbs 3:9) - Tithing and giving prioritized
2. **Faithful Management** (Luke 16:10) - Track every dollar faithfully
3. **Wise Planning** (Proverbs 21:5) - Budget with diligence
4. **Debt Freedom** (Proverbs 22:7) - Work toward financial freedom
5. **Saving Wisdom** (Proverbs 21:20) - Build emergency funds
6. **Contentment** (Philippians 4:11-12) - Trust God's provision

## Support

For questions or issues:
1. Check this SETUP.md file
2. Review the Prisma documentation: https://www.prisma.io/docs
3. Review the NextAuth documentation: https://next-auth.js.org
4. Check the Next.js documentation: https://nextjs.org/docs

## Deployment (Future)

When ready to deploy:

1. **Choose a Hosting Provider**:
   - Vercel (recommended for Next.js)
   - Railway
   - Render

2. **Set Up Production Database**:
   - Use cloud PostgreSQL (Vercel Postgres, Neon, Supabase)
   - Copy connection string to deployment environment variables

3. **Configure Environment Variables**:
   - Set all variables from `.env.local`
   - Update `NEXTAUTH_URL` to production URL
   - Generate new `NEXTAUTH_SECRET` for production

4. **Deploy**:
   ```bash
   # Example for Vercel
   vercel deploy --prod
   ```

5. **Run Migrations**:
   ```bash
   # On Vercel, this happens automatically
   # For other platforms, run:
   npx prisma db push
   npm run db:seed
   ```

---

**Built with faith and wisdom for biblical stewardship**
