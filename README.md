# Biblical Stewardship Budgeting App

A Next.js application for faithful financial stewardship, built with biblical principles at its core. This app helps users honor God with their wealth by prioritizing giving, tracking expenses with percentage-based budgeting, and maintaining a stewardship mindset.

## Features

### 🙏 **Stewardship-First Design**
- **Giving prioritized**: Tithe and offerings positioned prominently
- **Biblical encouragement**: Scripture verses integrated throughout the app
- **Faithful perspective**: Emphasizes stewardship over ownership

### 💰 **Budget Management**
- **Percentage-based budgeting**: Based on net spendable income
- **Category tracking**: Housing (30%), Transportation (12%), etc.
- **Variance analysis**: Track actual vs. budgeted expenses
- **Real-time updates**: Edit budget allocations inline

### 💝 **Giving Tracker**
- **Tithe calculation**: Automatic 10% calculation with override option
- **Multiple giving types**: Tithe, offerings, missions, charity
- **Check number tracking**: Complete giving history
- **Annual summaries**: Track faithful giving throughout the year

### 📊 **Dashboard Overview**
- **Key metrics**: Income, giving, expenses, savings at a glance
- **Budget status**: Visual indicators for categories over/under budget
- **Future planning**: Social Security integration planning
- **Portfolio tracking**: Investment account balances

## Based on Your Excel Budget Structure

This app was built by analyzing your existing "AABudget updated 10.14.25.xlsx" file and incorporates:

- **Your actual income sources**: Fuller Theological Seminary income
- **Your expense categories**: All 10 categories with correct percentages
- **Your investment accounts**: Schwab, TIAA, etc.
- **Your debt payments**: AMEX, BNA, SBA loan structure
- **Future planning**: Social Security starting January 2025

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom stewardship theme
- **Icons**: Lucide React
- **Database**: PostgreSQL schema provided
- **Charts**: Recharts for visualizations

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (for production)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Pages & Features

### 🏠 **Dashboard** (`/`)
- Monthly income, giving, and expense overview
- Beautiful charts and visualizations
- Budget category status with visual indicators
- Biblical encouragement with Proverbs 3:9
- Future planning notifications

### 💰 **Income** (`/income`)
- Track Fuller Seminary income sources
- Social Security planning for 2025
- Investment and retirement income
- Monthly/annual projections
- Active/inactive income management

### 💝 **Giving** (`/giving`)
- Add/edit giving entries with check numbers
- Track tithes, offerings, missions, and charity
- Monthly giving summaries
- Biblical encouragement with 2 Corinthians 9:7

### 📊 **Budget** (`/budget`)
- Detailed budget categories based on your Excel structure
- Inline editing of budgeted and actual amounts
- Variance tracking with color-coded indicators
- Subcategory breakdown for each major category

### 📈 **Reports** (`/reports`)
- Annual giving summaries for tax purposes
- Budget variance analysis
- Tax-ready giving statements
- Stewardship review with biblical encouragement

### ⚙️ **Settings** (`/settings`)
- Customize budget percentages
- Set default tithe percentage
- Configure notifications
- Export/import data backup
- Biblical quote preferences

## Database Schema

The app includes a complete PostgreSQL schema (`schema.sql`) with:

- **Users & Authentication**: Secure user accounts
- **Budget Periods**: Monthly budget tracking
- **Income Sources**: Multiple income streams
- **Expense Categories**: Hierarchical category structure
- **Giving Entries**: Detailed giving history
- **Investment Accounts**: Portfolio tracking
- **Stewardship Content**: Biblical encouragement system

## Biblical Foundation

This app is built on key stewardship principles:

- **"Honor the Lord with your wealth, with the firstfruits of all your crops"** (Proverbs 3:9)
- **"Each of you should give what you have decided in your heart to give"** (2 Corinthians 9:7)
- **"Whoever can be trusted with very little can also be trusted with much"** (Luke 16:10)

---

*"But remember the Lord your God, for it is he who gives you the ability to produce wealth"* - Deuteronomy 8:18
