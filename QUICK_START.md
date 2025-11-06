# Quick Start Guide - Get Running in 5 Minutes! 🚀

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check npm
npm --version

# Check if PostgreSQL is available
which psql
```

---

## Option 1: Quick Start with Local PostgreSQL

### Step 1: Create Database

```bash
# Start PostgreSQL (macOS)
brew services start postgresql@15

# Create database
createdb biblical_budget

# Verify it was created
psql -l | grep biblical_budget
```

### Step 2: Set Up Environment Variables

```bash
# Copy example file
cp .env.example .env.local

# Edit .env.local with your favorite editor
nano .env.local
```

**Edit `.env.local` to contain:**
```env
# Database (update with your PostgreSQL credentials)
DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/biblical_budget"

# NextAuth (generate a secret)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here-run-command-below"

# To generate NEXTAUTH_SECRET, run:
# openssl rand -base64 32
```

**Quick command to generate secret:**
```bash
# Generate and copy to clipboard (macOS)
openssl rand -base64 32 | pbcopy

# Or just display it
openssl rand -base64 32
```

### Step 3: Push Schema and Seed Database

```bash
# Push Prisma schema to database
npm run db:push

# Seed with scripture verses and budget rules
npm run db:seed
```

**Expected output:**
```
✔ Seeded 34 scripture verses
✔ Seeded 6 scripture contexts
✔ Seeded 6 budget rules
✔ Database seed completed successfully!
```

### Step 4: Run the App

```bash
npm run dev
```

**App will be available at:** http://localhost:3000

---

## Option 2: Quick Start with Cloud Database (Neon)

If you don't have PostgreSQL locally, use Neon (free serverless PostgreSQL):

### Step 1: Create Neon Database

1. Go to https://neon.tech
2. Sign up (free)
3. Create a new project
4. Copy the connection string (looks like: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb`)

### Step 2: Set Up Environment

```bash
cp .env.example .env.local
```

**Edit `.env.local`:**
```env
DATABASE_URL="postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run-openssl-rand-base64-32"
```

### Step 3: Push & Seed

```bash
npm run db:push
npm run db:seed
```

### Step 4: Run

```bash
npm run dev
```

---

## Testing Checklist ✅

### 1. Registration & Login (5 min)

```
✓ Visit: http://localhost:3000/register
✓ Create account:
  - Email: test@example.com
  - Password: password123
  - First Name: John
  - Last Name: Doe
✓ Click "Create Account"
✓ You'll be redirected to login
✓ Sign in with your credentials
✓ You should see the Dashboard
```

### 2. Test Actions Page (5 min)

```
✓ Visit: http://localhost:3000/actions
✓ You'll see "No action items yet"
✓ Click "Generate Action Items"
✓ You should see: "Action items already generated for this period"
  (This is expected - no budget data yet!)
```

### 3. Add Sample Budget Data (10 min)

Since existing pages still use localStorage, you can:

**Option A: Use existing pages with localStorage**
```
✓ Visit /income - Add income entries
✓ Visit /budget - Add expense entries
✓ Visit /giving - Add giving entries
```

**Option B: Use Prisma Studio (recommended)**
```bash
# Open Prisma Studio GUI
npm run db:studio
```

Then in the browser (http://localhost:5555):

1. **Add Income Source:**
   - Go to `IncomeSource` table
   - Click "Add record"
   - Fill in:
     - userId: (copy from Users table)
     - name: "Paycheck"
     - sourceType: "w2"
     - isTaxable: true
     - isActive: true
   - Save

2. **Create Budget Period:**
   - Go to `BudgetPeriod` table
   - Add record:
     - userId: (your user ID)
     - month: 10
     - year: 2025
     - startingBalance: 0
   - Save

3. **Add Income Entry:**
   - Go to `IncomeEntry` table
   - Add record:
     - budgetPeriodId: (copy from BudgetPeriod)
     - incomeSourceId: (copy from IncomeSource)
     - amount: 5000
     - dateReceived: 2025-10-15
   - Save

4. **Add Giving Entry:**
   - Go to `GivingEntry` table
   - Add record:
     - budgetPeriodId: (your budget period ID)
     - givingType: "tithe"
     - amount: 400
     - recipient: "Church"
     - dateGiven: 2025-10-07
   - Save

5. **Create Expense Category:**
   - Go to `ExpenseCategory` table
   - Add record:
     - userId: (your user ID)
     - name: "Housing"
     - categoryType: "housing"
     - budgetPercentage: 30
     - sortOrder: 1
     - isActive: true
   - Save

6. **Create Expense Subcategory:**
   - Go to `ExpenseSubcategory` table
   - Add record:
     - categoryId: (your expense category ID)
     - name: "Mortgage"
     - budgetedAmount: 2000
     - sortOrder: 1
     - isActive: true
   - Save

7. **Add Expense Entry:**
   - Go to `ExpenseEntry` table
   - Add record:
     - budgetPeriodId: (your budget period ID)
     - subcategoryId: (your subcategory ID)
     - amount: 2100
     - description: "January mortgage"
     - transactionDate: 2025-10-01
     - paymentMethod: "check"
   - Save

### 4. Generate Action Items (2 min)

```
✓ Return to: http://localhost:3000/actions
✓ Click "Generate Action Items"
✓ You should now see action items!
✓ Expected actions:
  - "Increase Giving to Tithe Level" (you gave 8%, not 10%)
  - "Reduce Housing Spending" (you spent $2100, budgeted $2000)
  - "Build Emergency Fund" (if no savings)
```

### 5. Test Action Item Features (5 min)

```
✓ Click the status icon (circle) - marks as "in progress"
✓ Click again - marks as "completed"
✓ Click "Update progress" button
✓ Enter a percentage (e.g., 50)
✓ Save - progress bar should update
✓ Click ▼ to expand recommendations
✓ Click ▲ to collapse
✓ Try the filters: All, Active, In Progress, Completed
✓ Click X to dismiss an action item
```

### 6. Test Budget Analysis API (2 min)

Open browser console and run:

```javascript
// Get budget analysis
fetch('/api/budget')
  .then(r => r.json())
  .then(data => console.log(data))

// You should see:
// - analysis.metrics (income, expenses, ratios, etc.)
// - scripture (context-aware verse)
// - healthScore (0-100)
```

### 7. Test Scripture API (1 min)

```javascript
// Get daily scripture
fetch('/api/scripture?type=daily')
  .then(r => r.json())
  .then(data => console.log(data))

// Get giving scriptures
fetch('/api/scripture?type=all&category=giving')
  .then(r => r.json())
  .then(data => console.log(data))
```

---

## Common Issues & Solutions

### Issue: "Cannot connect to database"

**Solution:**
```bash
# Check DATABASE_URL in .env.local
cat .env.local | grep DATABASE_URL

# Test connection
psql "$DATABASE_URL"

# If local PostgreSQL isn't running:
brew services start postgresql@15
```

### Issue: "User already exists"

**Solution:** Use a different email or reset the database:
```bash
npx prisma db push --force-reset
npm run db:seed
```

### Issue: "NEXTAUTH_SECRET is not set"

**Solution:**
```bash
# Generate secret
openssl rand -base64 32

# Add to .env.local
echo 'NEXTAUTH_SECRET="generated-secret-here"' >> .env.local
```

### Issue: "Module not found"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Issue: "Action items not generating"

**Possible causes:**
1. No budget data exists → Add income/expense/giving entries
2. Budget period not created → Will auto-create, but add data first
3. Not enough data → Need at least 1 income, 1 expense, 1 giving entry

**Solution:** Add sample data via Prisma Studio (see Step 3 above)

### Issue: "Page not found" for /actions

**Solution:** Make sure dev server is running:
```bash
npm run dev
```

---

## Verification Commands

### Check Database

```bash
# Open Prisma Studio
npm run db:studio

# Check tables exist
psql "$DATABASE_URL" -c "\dt"

# Count scripture verses
psql "$DATABASE_URL" -c "SELECT COUNT(*) FROM stewardship_content;"
# Should return ~34

# Count budget rules
psql "$DATABASE_URL" -c "SELECT COUNT(*) FROM budget_rules;"
# Should return 6
```

### Check API Endpoints

```bash
# Health check (should redirect to login)
curl http://localhost:3000/api/actions

# After login, check with session cookie
# (Get cookie from browser dev tools)
curl http://localhost:3000/api/actions \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN"
```

---

## Next Steps After Testing

Once you've verified everything works:

1. **Connect existing pages to APIs** (see IMPLEMENTATION_SUMMARY.md)
2. **Add context-aware scripture to Dashboard**
3. **Display health score and top actions on Dashboard**
4. **Deploy to production** (see SETUP.md)

---

## Quick Reference

### NPM Scripts
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push schema to database
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio GUI
```

### Important URLs
- App: http://localhost:3000
- Prisma Studio: http://localhost:5555
- Register: http://localhost:3000/register
- Login: http://localhost:3000/login
- Actions: http://localhost:3000/actions
- Dashboard: http://localhost:3000

### Key Files
- Environment: `.env.local`
- Database Schema: `prisma/schema.prisma`
- Seed Data: `prisma/seed.ts`
- Actions Page: `src/app/actions/page.tsx`
- API Routes: `src/app/api/*`

---

## Support

Need help? Check these files:
- **SETUP.md** - Detailed setup instructions
- **API_DOCUMENTATION.md** - Complete API reference
- **ACTIONS_PAGE_GUIDE.md** - Actions page guide
- **IMPLEMENTATION_SUMMARY.md** - Feature overview

---

**You're all set! Start testing and enjoy your Christian budgeting app!** 🎉🙏

**May this app help you honor God with your finances!** 💰📖
