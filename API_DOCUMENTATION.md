# API Documentation

Complete API reference for the Biblical Stewardship Budget application.

## Authentication

All API routes require authentication via NextAuth.js session. Include session cookie in requests.

**Base URL:** `http://localhost:3000/api` (development)

---

## Table of Contents

1. [Authentication APIs](#authentication-apis)
2. [Income APIs](#income-apis)
3. [Expense APIs](#expense-apis)
4. [Giving APIs](#giving-apis)
5. [Budget Analysis APIs](#budget-analysis-apis)
6. [Action Items APIs](#action-items-apis)
7. [Scripture APIs](#scripture-apis)

---

## Authentication APIs

### Register User

**POST** `/api/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Login

**POST** `/api/auth/signin`

Handled by NextAuth.js. Use `signIn('credentials', { email, password })` on the client.

### Logout

**POST** `/api/auth/signout`

Handled by NextAuth.js. Use `signOut()` on the client.

---

## Income APIs

### Income Sources

#### Get Income Sources

**GET** `/api/income/sources?activeOnly=true`

Get all income sources for the authenticated user.

**Query Parameters:**
- `activeOnly` (boolean, optional): Filter to active sources only

**Response (200):**
```json
{
  "incomeSources": [
    {
      "id": "uuid",
      "userId": "uuid",
      "name": "Software Engineering",
      "sourceType": "w2",
      "isTaxable": true,
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Source Types:**
- `w2` - W-2 employment
- `1099` - 1099 contract work
- `gig` - Gig work (Uber, DoorDash, etc.)
- `retirement` - Retirement income
- `social_security` - Social Security
- `investment` - Investment income
- `other` - Other income

#### Create Income Source

**POST** `/api/income/sources`

Create a new income source.

**Request Body:**
```json
{
  "name": "Software Engineering",
  "sourceType": "w2",
  "isTaxable": true,
  "isActive": true
}
```

**Response (201):**
```json
{
  "incomeSource": {
    "id": "uuid",
    "userId": "uuid",
    "name": "Software Engineering",
    "sourceType": "w2",
    "isTaxable": true,
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update Income Source

**PATCH** `/api/income/sources`

Update an income source.

**Request Body:**
```json
{
  "id": "uuid",
  "name": "Senior Software Engineer",
  "isActive": true
}
```

**Response (200):**
```json
{
  "incomeSource": { /* updated income source */ }
}
```

#### Delete Income Source

**DELETE** `/api/income/sources?id=uuid`

Delete an income source.

**Response (200):**
```json
{
  "message": "Income source deleted successfully"
}
```

---

### Income Entries

#### Get Income Entries

**GET** `/api/income/entries?budgetPeriodId=uuid&incomeSourceId=uuid`

Get income entries.

**Query Parameters:**
- `budgetPeriodId` (uuid, optional): Filter by budget period
- `incomeSourceId` (uuid, optional): Filter by income source

**Response (200):**
```json
{
  "incomeEntries": [
    {
      "id": "uuid",
      "budgetPeriodId": "uuid",
      "incomeSourceId": "uuid",
      "amount": 5000.00,
      "notes": "Bi-weekly paycheck",
      "dateReceived": "2024-01-15",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "incomeSource": {
        "name": "Software Engineering",
        "sourceType": "w2"
      },
      "budgetPeriod": {
        "month": 1,
        "year": 2024
      }
    }
  ]
}
```

#### Create Income Entry

**POST** `/api/income/entries`

Record an income receipt.

**Request Body:**
```json
{
  "incomeSourceId": "uuid",
  "amount": 5000.00,
  "dateReceived": "2024-01-15",
  "notes": "Bi-weekly paycheck",
  "budgetPeriodId": "uuid" // optional, defaults to current period
}
```

**Response (201):**
```json
{
  "incomeEntry": { /* created income entry */ }
}
```

#### Update Income Entry

**PATCH** `/api/income/entries`

**Request Body:**
```json
{
  "id": "uuid",
  "amount": 5250.00,
  "notes": "Updated amount"
}
```

#### Delete Income Entry

**DELETE** `/api/income/entries?id=uuid`

---

## Expense APIs

### Expense Categories

#### Get Expense Categories

**GET** `/api/expenses/categories?activeOnly=true`

Get all expense categories with subcategories.

**Response (200):**
```json
{
  "categories": [
    {
      "id": "uuid",
      "userId": "uuid",
      "name": "Housing",
      "categoryType": "housing",
      "budgetPercentage": 30.00,
      "sortOrder": 1,
      "isActive": true,
      "subcategories": [
        {
          "id": "uuid",
          "name": "Mortgage",
          "budgetedAmount": 2000.00
        }
      ]
    }
  ]
}
```

#### Create Expense Category

**POST** `/api/expenses/categories`

**Request Body:**
```json
{
  "name": "Housing",
  "categoryType": "housing",
  "budgetPercentage": 30.00,
  "sortOrder": 1,
  "isActive": true
}
```

#### Update / Delete

Similar patterns to income sources.

---

### Expense Subcategories

#### Get Expense Subcategories

**GET** `/api/expenses/subcategories?categoryId=uuid&activeOnly=true`

**Response (200):**
```json
{
  "subcategories": [
    {
      "id": "uuid",
      "categoryId": "uuid",
      "name": "Mortgage",
      "budgetedAmount": 2000.00,
      "sortOrder": 1,
      "category": {
        "name": "Housing",
        "categoryType": "housing"
      }
    }
  ]
}
```

#### Create Expense Subcategory

**POST** `/api/expenses/subcategories`

**Request Body:**
```json
{
  "categoryId": "uuid",
  "name": "Mortgage",
  "budgetedAmount": 2000.00,
  "sortOrder": 1,
  "isActive": true
}
```

---

### Expense Entries

#### Get Expense Entries

**GET** `/api/expenses/entries?budgetPeriodId=uuid&subcategoryId=uuid&categoryId=uuid`

**Response (200):**
```json
{
  "expenseEntries": [
    {
      "id": "uuid",
      "budgetPeriodId": "uuid",
      "subcategoryId": "uuid",
      "amount": 2100.00,
      "description": "January mortgage payment",
      "transactionDate": "2024-01-01",
      "paymentMethod": "check",
      "checkNumber": "1234",
      "notes": "",
      "subcategory": {
        "name": "Mortgage",
        "category": {
          "name": "Housing",
          "categoryType": "housing"
        }
      }
    }
  ]
}
```

#### Create Expense Entry

**POST** `/api/expenses/entries`

**Request Body:**
```json
{
  "subcategoryId": "uuid",
  "amount": 2100.00,
  "description": "January mortgage payment",
  "transactionDate": "2024-01-01",
  "paymentMethod": "check",
  "checkNumber": "1234",
  "notes": "",
  "budgetPeriodId": "uuid" // optional, defaults to current
}
```

**Payment Methods:**
- `check`
- `credit_card`
- `cash`
- `transfer`
- `other`

---

## Giving APIs

### Get Giving Entries

**GET** `/api/giving?budgetPeriodId=uuid&givingType=tithe&year=2024`

**Query Parameters:**
- `budgetPeriodId` (uuid, optional): Filter by budget period
- `givingType` (string, optional): Filter by giving type
- `year` (number, optional): Get all giving for year

**Response (200):**
```json
{
  "givingEntries": [
    {
      "id": "uuid",
      "budgetPeriodId": "uuid",
      "givingType": "tithe",
      "recipient": "Local Church",
      "amount": 500.00,
      "paymentMethod": "check",
      "checkNumber": "1001",
      "notes": "",
      "dateGiven": "2024-01-07",
      "budgetPeriod": {
        "month": 1,
        "year": 2024
      }
    }
  ],
  "summary": {
    "total": 500.00,
    "byType": {
      "tithe": 400.00,
      "offering": 100.00
    },
    "count": 1
  }
}
```

**Giving Types:**
- `tithe` - Regular tithe (10%)
- `offering` - Additional offering
- `missions` - Missions support
- `charity` - Charitable giving
- `other` - Other giving

### Create Giving Entry

**POST** `/api/giving`

**Request Body:**
```json
{
  "givingType": "tithe",
  "amount": 500.00,
  "recipient": "Local Church",
  "paymentMethod": "check",
  "checkNumber": "1001",
  "notes": "Weekly tithe",
  "dateGiven": "2024-01-07",
  "budgetPeriodId": "uuid" // optional
}
```

### Update / Delete

Similar patterns to other entities.

---

## Budget Analysis APIs

### Get Budget Analysis

**GET** `/api/budget?budgetPeriodId=uuid&month=1&year=2024`

Get comprehensive budget analysis with metrics, flags, health score, and context-aware scripture.

**Query Parameters:**
- `budgetPeriodId` (uuid, optional): Specific budget period
- `month` (number, optional): Month (1-12)
- `year` (number, optional): Year
- If none provided, analyzes current month

**Response (200):**
```json
{
  "analysis": {
    "userId": "uuid",
    "budgetPeriodId": "uuid",
    "month": 1,
    "year": 2024,
    "metrics": {
      "totalIncome": 5000.00,
      "totalExpenses": 4200.00,
      "totalGiving": 500.00,
      "givingPercentage": 10.0,
      "totalDebt": 1500.00,
      "debtToIncomeRatio": 0.30,
      "totalSavings": 500.00,
      "savingsRate": 10.0,
      "budgetVariance": 300.00,
      "isOverBudget": false,
      "netSpendable": 4500.00,
      "categoryVariances": [
        {
          "categoryId": "uuid",
          "categoryName": "Housing",
          "budgeted": 2000.00,
          "actual": 2100.00,
          "variance": 100.00,
          "variancePercentage": 5.0
        }
      ],
      "consecutiveMonthsOverBudget": 0,
      "emergencyFundMonths": 2.5
    },
    "flags": {
      "isOverBudget": false,
      "hasHighDebt": false,
      "hasLowGiving": false,
      "hasLowSavings": false,
      "hasNoEmergencyFund": true,
      "hasOverspendingCategories": ["uuid"],
      "isExcellentSteward": false
    }
  },
  "scripture": {
    "text": "In the house of the wise are stores of choice food and oil, but a foolish man devours all he has",
    "reference": "Proverbs 21:20",
    "encouragementType": "wisdom",
    "category": "saving"
  },
  "healthScore": 75,
  "period": {
    "id": "uuid",
    "month": 1,
    "year": 2024
  }
}
```

**Health Score:** 0-100 scale
- 100 = Perfect stewardship
- Points deducted for: over budget (-20), high debt (-25), low giving (-15), no emergency fund (-20), low savings (-10), overspending categories (-3 each, max -10)

---

## Action Items APIs

### Generate Action Items

**POST** `/api/actions/generate`

Analyzes current budget period and generates personalized action items.

**Response (201):**
```json
{
  "message": "Action items generated successfully",
  "count": 3,
  "actionItems": [
    {
      "id": "uuid",
      "userId": "uuid",
      "budgetPeriodId": "uuid",
      "title": "Build Emergency Fund",
      "description": "You currently have 2.5 months of expenses saved...",
      "priority": 3,
      "status": "active",
      "category": "savings",
      "scriptureVerse": "In the house of the wise...",
      "scriptureReference": "Proverbs 21:20",
      "progressPercentage": 0,
      "targetAmount": 12600.00,
      "currentAmount": 10500.00,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Priority Levels:**
- 4 = Urgent (high debt)
- 3 = High (low giving, no emergency fund)
- 2 = Medium (category overspending, low savings)
- 1 = Low (encouragement)

### Get Action Items

**GET** `/api/actions?status=active&budgetPeriodId=uuid`

**Query Parameters:**
- `status` (string, optional): Filter by status (active, in_progress, completed, dismissed)
- `budgetPeriodId` (uuid, optional): Filter by budget period

**Response (200):**
```json
{
  "actionItems": [
    {
      "id": "uuid",
      "title": "Build Emergency Fund",
      "description": "...",
      "priority": 3,
      "status": "active",
      "category": "savings",
      "scriptureVerse": "...",
      "scriptureReference": "Proverbs 21:20",
      "progressPercentage": 45,
      "targetAmount": 12600.00,
      "currentAmount": 10500.00,
      "budgetPeriod": {
        "month": 1,
        "year": 2024
      }
    }
  ]
}
```

### Update Action Item

**PATCH** `/api/actions`

Update action item status or progress.

**Request Body:**
```json
{
  "id": "uuid",
  "status": "in_progress",
  "progressPercentage": 50,
  "currentAmount": 11500.00
}
```

**Status Options:**
- `active` - Not yet started
- `in_progress` - Working on it
- `completed` - Finished
- `dismissed` - User dismissed

**Note:** If `currentAmount` is updated and `targetAmount` exists, `progressPercentage` is auto-calculated. When progress reaches 100%, status auto-changes to `completed`.

### Delete Action Item

**DELETE** `/api/actions?id=uuid`

---

## Scripture APIs

### Get Scripture

**GET** `/api/scripture?type=daily&category=giving`

Get scripture verses for display.

**Query Parameters:**
- `type` (string, required): Type of scripture to get
  - `daily` - Daily rotating scripture
  - `category` - First verse from category
  - `random` - Random verse from category
  - `all` - All verses from category
- `category` (string, required for category/random/all): Scripture category

**Scripture Categories:**
- `giving` - Giving & Generosity
- `debt` - Debt & Borrowing
- `saving` - Saving & Planning
- `contentment` - Contentment & Trust
- `work` - Work & Provision
- `stewardship` - Stewardship & Faithfulness

**Response (200):**
```json
{
  "scripture": {
    "text": "Honor the Lord with your wealth, with the firstfruits of all your crops",
    "reference": "Proverbs 3:9",
    "encouragementType": "wisdom",
    "category": "giving"
  }
}
```

For `type=all`:
```json
{
  "scriptures": [
    {
      "text": "...",
      "reference": "...",
      "encouragementType": "wisdom",
      "category": "giving"
    }
  ]
}
```

---

## Error Responses

All endpoints return standard error responses:

**400 Bad Request:**
```json
{
  "error": "Validation error message"
}
```

**401 Unauthorized:**
```json
{
  "error": "Unauthorized"
}
```

**404 Not Found:**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Failed to perform action"
}
```

---

## Usage Examples

### Complete Budget Entry Flow

```typescript
// 1. Create income source (one-time)
const incomeSource = await fetch('/api/income/sources', {
  method: 'POST',
  body: JSON.stringify({
    name: 'Paycheck',
    sourceType: 'w2',
    isTaxable: true
  })
})

// 2. Record income entry
await fetch('/api/income/entries', {
  method: 'POST',
  body: JSON.stringify({
    incomeSourceId: incomeSource.id,
    amount: 5000,
    dateReceived: '2024-01-15'
  })
})

// 3. Record giving
await fetch('/api/giving', {
  method: 'POST',
  body: JSON.stringify({
    givingType: 'tithe',
    amount: 500,
    recipient: 'Church',
    dateGiven: '2024-01-07'
  })
})

// 4. Record expense
await fetch('/api/expenses/entries', {
  method: 'POST',
  body: JSON.stringify({
    subcategoryId: 'housing-mortgage-id',
    amount: 2000,
    description: 'Mortgage',
    transactionDate: '2024-01-01'
  })
})

// 5. Get budget analysis
const analysis = await fetch('/api/budget')

// 6. Generate action items
await fetch('/api/actions/generate', { method: 'POST' })

// 7. Get action items
const actions = await fetch('/api/actions')
```

---

## Notes

- All monetary amounts are in decimal format (e.g., 100.00)
- All dates are ISO 8601 strings (e.g., "2024-01-15")
- UUIDs are used for all IDs
- All endpoints require valid session authentication
- Budget periods are automatically created if not specified
- Scripture is context-aware based on budget analysis

---

**Built with faith and wisdom for biblical stewardship** 🙏
