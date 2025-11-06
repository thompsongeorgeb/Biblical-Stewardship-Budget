# Biblical Stewardship Budget

A comprehensive Christian budgeting application that helps users manage their finances according to biblical principles. Features include income tracking, tithing, expense management, personalized action plans, and context-aware Scripture guidance.

## Features

### 🔐 **Authentication & Multi-User Support**
- Secure user registration and login with NextAuth.js
- JWT-based sessions with bcrypt password hashing
- Protected routes with middleware
- Personalized data for each user

### 💰 **Income Tracking**
- Track multiple income sources (W2, 1099, gig work, rental, investment)
- Monthly and one-time income entries
- Source-based categorization
- Income analysis and projections

### 💝 **Giving & Tithing**
- Prominently track tithes and charitable giving
- Multiple giving types: tithe, offering, missions, charity
- Giving percentage calculation
- Annual giving summaries

### 📊 **Expense Management**
- Categorize expenses with detailed subcategories
- Track spending patterns
- Category-based budget analysis
- Debt tracking and monitoring

### 🎯 **Action Plan System**
- Personalized, practical money-saving recommendations
- Priority-based action items (1=encouragement to 4=urgent)
- Progress tracking with percentage completion
- Rule-based generation from budget analysis
- Expandable recommendations for each action

### 📖 **Context-Aware Scripture**
- Biblical guidance that adapts to your financial situation
- Priority-based matching (debt → giving → overspending → encouragement)
- 34+ scripture verses across 6 categories
- Integrated throughout the app

### 💯 **Budget Health Score**
- Visual indicator of financial health (0-100 scale)
- Comprehensive budget analysis engine
- 15+ metrics including debt-to-income ratio, savings rate, emergency fund
- Identifies budget flags and areas for improvement

## Technology Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with JWT sessions
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Icons**: Lucide React
- **State Management**: React Hooks with @tanstack/react-query

## Architecture

- **19 Database Models**: Complete schema for users, income, expenses, giving, budgets, actions, and scripture
- **33 API Endpoints**: RESTful API for all features
- **3 Core Engines**: Budget analysis, rules engine, and scripture engine
- **Server-Side Rendering**: Next.js App Router with React Server Components
- **Protected Routes**: Middleware-based authentication

## Getting Started

See **[START_HERE.md](./START_HERE.md)** for a quick overview, or **[QUICK_START.md](./QUICK_START.md)** for detailed setup instructions.

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL database

### Quick Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/thompsongeorgeb/Biblical-Stewardship-Budget.git
   cd Biblical-Stewardship-Budget
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your database URL and NextAuth secret.

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Visit the app**
   Navigate to [http://localhost:3000/register](http://localhost:3000/register) to create an account.

## Documentation

- **[START_HERE.md](./START_HERE.md)** - Quick overview and testing guide
- **[QUICK_START.md](./QUICK_START.md)** - 5-minute setup guide with database options
- **[SETUP.md](./SETUP.md)** - Complete setup and deployment guide
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference (33 endpoints)
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical overview of all features
- **[ACTIONS_PAGE_GUIDE.md](./ACTIONS_PAGE_GUIDE.md)** - Actions page feature guide

## Pages

### 🔐 **Authentication**
- `/register` - User registration with secure password hashing
- `/login` - User login with session management

### 🏠 **Dashboard** (`/`)
- Monthly income, giving, and expense overview
- Budget health score display
- Context-aware scripture
- Quick access to action items

### 💰 **Income** (`/income`)
- Track multiple income sources
- Add income entries
- View income history
- Source-based categorization

### 💝 **Giving** (`/giving`)
- Add/edit giving entries
- Track tithes, offerings, missions, charity
- Monthly and annual summaries
- Giving percentage tracking

### 📊 **Budget** (`/budget`)
- Category-based expense tracking
- Budget vs actual comparison
- Variance analysis
- Subcategory breakdown

### 🎯 **Actions** (`/actions`)
- View personalized action items
- Track progress on recommendations
- Filter by status (active, in progress, completed)
- Expandable recommendations with practical steps
- Scripture integration for each action

### 📈 **Reports** (`/reports`)
- Budget variance analysis
- Giving summaries
- Financial trends
- Health score history

### ⚙️ **Settings** (`/settings`)
- User profile management
- Budget preferences
- Notification settings
- Data export/import

## Database Schema

The app includes 19 Prisma models covering:

- **Users & Authentication**: Secure user accounts with password hashing
- **Budget Periods**: Monthly budget tracking
- **Income**: Sources and entries with multiple income types
- **Expenses**: Categories, subcategories, and entries
- **Giving**: Tithing and charitable giving tracking
- **Investments**: Account balances and portfolio tracking
- **Actions**: Action items with progress tracking and recommendations
- **Scripture**: Stewardship content with context-aware selection
- **Budget Rules**: Rule engine for generating action items
- **User Settings**: Customizable preferences

## Environment Variables

Required environment variables (see `.env.example`):

- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: Your application URL (http://localhost:3000 for development)
- `NEXTAUTH_SECRET`: Random secret for JWT encryption (generate with `openssl rand -base64 32`)

## Biblical Foundation

This app is built on key stewardship principles:

- **"Honor the Lord with your wealth, with the firstfruits of all your crops"** (Proverbs 3:9)
- **"Each of you should give what you have decided in your heart to give"** (2 Corinthians 9:7)
- **"Whoever can be trusted with very little can also be trusted with much"** (Luke 16:10)

---

*"But remember the Lord your God, for it is he who gives you the ability to produce wealth"* - Deuteronomy 8:18
