# Actions Page - Feature Guide

## Overview

The **Actions Page** (`/actions`) is a brand-new feature that displays personalized financial action items generated from your budget analysis. It's one of the core differentiators of this Christian budgeting app.

---

## What Was Built

### 1. **Components** (4 files)

#### `PriorityBadge.tsx`
- Displays priority level with color coding
- 4 levels: Urgent (red), High (orange), Medium (yellow), Low/Encouragement (green)
- Includes appropriate icons (AlertTriangle, AlertCircle, Info, CheckCircle)

#### `ProgressBar.tsx`
- Visual progress indicator (0-100%)
- Color-coded: Green (75%+), Blue (50-74%), Yellow (25-49%), Gray (0-24%)
- Shows current amount vs target amount
- Smooth animations

#### `ActionCard.tsx`
- Comprehensive card displaying an action item
- Features:
  - Priority badge
  - Status toggle (active → in progress → completed)
  - Progress bar with update functionality
  - Biblical scripture quote
  - Expandable recommendations list
  - Dismiss/delete button
  - Visual indicators for status

#### `useActions` Hook
- Custom React hook for managing action items
- Functions:
  - `fetchActions()` - Get action items (with optional status filter)
  - `generateActions()` - Generate new action items based on budget
  - `updateActionStatus()` - Update status (active/in_progress/completed)
  - `updateActionProgress()` - Update progress percentage
  - `deleteAction()` - Delete/dismiss action item
- State management:
  - `actions` - Array of action items
  - `isLoading` - Loading state
  - `error` - Error state
  - `isGenerating` - Generating state

### 2. **Actions Page** (`/actions/page.tsx`)

A complete, feature-rich page with:

#### Header Section
- Title and description
- "Generate Action Items" button
- Success message after generation

#### Stats Dashboard
- 4 stat cards showing:
  - Total Actions
  - Active items
  - In Progress items
  - Completed items
- Color-coded with icons

#### Filters
- Filter by: All, Active, In Progress, Completed
- Active filter highlighted in blue

#### Action Items Display
- Sorted by priority (Urgent first)
- Each action card includes:
  - Priority badge
  - Status checkbox
  - Description
  - Progress bar (if applicable)
  - Scripture verse
  - Expandable recommendations (4-5 per action)
  - Update progress button
  - Dismiss button

#### Empty State
- Displayed when no action items exist
- Large "Generate Action Items" button
- Helpful message

#### Biblical Encouragement Footer
- Displays relevant scripture
- Proverbs 21:5

---

## How It Works

### 1. User Flow

```
User visits /actions
↓
Page loads action items (if any exist)
↓
User clicks "Generate Action Items"
↓
API analyzes current budget period
↓
Rules engine evaluates:
  - Income vs expenses
  - Giving percentage
  - Debt-to-income ratio
  - Savings rate
  - Emergency fund
  - Category overspending
↓
Generates 1-6 action items with:
  - Priority level
  - Description with specific numbers
  - Scripture verse
  - Recommendations
  - Target amounts
↓
Action items displayed sorted by priority
```

### 2. Interaction Flow

```
User sees action item
↓
Clicks status icon to mark "in progress"
↓
Clicks "Update progress" to track progress
↓
Enters percentage (0-100)
↓
Progress bar updates
↓
When reaches 100%, auto-marks as completed
↓
Completed items shown with checkmark and strikethrough
```

### 3. Action Item Types

**Generated automatically based on budget analysis:**

1. **High Debt** (Priority: Urgent)
   - When debt > 40% of income
   - Recommendations: Debt snowball, increase income, avoid new debt

2. **Low Giving** (Priority: High)
   - When giving < 10% (tithe)
   - Recommendations: First fruits principle, trust God, automate giving

3. **Category Overspending** (Priority: Medium-High)
   - Top 3 over-budget categories
   - Recommendations: Category-specific (dining out, transportation, etc.)

4. **No Emergency Fund** (Priority: High)
   - When savings < 3 months expenses
   - Recommendations: Start with $1,000, automate savings, 10% monthly

5. **Low Savings** (Priority: Medium)
   - When savings < 10% of income
   - Recommendations: Automate, start small, save windfalls

6. **Excellent Stewardship** (Priority: Low - Encouragement)
   - When meeting all goals
   - Recommendations: Continue, increase giving, share wisdom

---

## Features

### ✅ Real-Time Status Updates
- Click the status icon to cycle through: Active → In Progress → Completed
- Visual feedback with icons and colors
- Completed items shown with strikethrough

### ✅ Progress Tracking
- Visual progress bar
- Click "Update progress" to manually update
- Auto-calculates if target amount is set
- Auto-completes when reaching 100%

### ✅ Biblical Integration
- Each action includes relevant scripture verse
- Encourages spiritual approach to finances
- Footer with additional encouragement

### ✅ Actionable Recommendations
- 4-5 specific, practical steps per action
- Expandable/collapsible for clean UI
- Context-aware based on issue type

### ✅ Priority-Based Display
- Urgent items shown first (red)
- Sorted by priority, then date
- Clear visual hierarchy

### ✅ Stats Dashboard
- Quick overview of action item status
- Color-coded cards
- Icons for visual appeal

### ✅ Filtering
- Filter by status: All, Active, In Progress, Completed
- Dismissed items hidden from view
- Easy switching between views

### ✅ Responsive Design
- Works on mobile and desktop
- Tailwind CSS styling
- Clean, modern interface

---

## API Integration

The Actions Page uses these API endpoints:

```typescript
// Get action items
GET /api/actions?status=active

// Generate new action items
POST /api/actions/generate

// Update action item
PATCH /api/actions
Body: { id, status, progressPercentage }

// Delete action item
DELETE /api/actions?id=uuid
```

---

## Sample Screenshots (Described)

### Empty State
```
┌─────────────────────────────────────────┐
│  Action Plan                            │
│  Personalized steps to improve your     │
│  financial stewardship                  │
│                   [Generate Action Items]│
├─────────────────────────────────────────┤
│  📊 Stats Dashboard (all zeros)         │
├─────────────────────────────────────────┤
│         🎯 No action items yet          │
│                                         │
│  Generate action items based on your    │
│  current budget to get personalized     │
│  recommendations.                       │
│                                         │
│     [Generate Action Items Button]      │
└─────────────────────────────────────────┘
```

### With Action Items
```
┌─────────────────────────────────────────┐
│  Action Plan         [Generate Actions] │
├─────────────────────────────────────────┤
│  📊 Total: 4  Active: 2  Progress: 1  ✓: 1│
├─────────────────────────────────────────┤
│  [All] [Active] [In Progress] [Completed]│
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐  │
│  │ ⚠️ Build Emergency Fund    [🗑️]   │  │
│  │ [High Priority]                   │  │
│  │                                   │  │
│  │ You currently have 2.5 months...  │  │
│  │                                   │  │
│  │ Progress: 45% ▓▓▓▓▓▓▓░░░░░░░      │  │
│  │                                   │  │
│  │ 📖 "In the house of the wise..."  │  │
│  │    - Proverbs 21:20               │  │
│  │                                   │  │
│  │ ▼ Action Steps (5)                │  │
│  │   • Start with $1,000 goal        │  │
│  │   • Set aside 10% monthly         │  │
│  │   • Automate transfers            │  │
│  │   ...                             │  │
│  └───────────────────────────────────┘  │
│                                         │
│  [More action cards...]                 │
│                                         │
│  💙 "The plans of the diligent lead to  │
│     profit..." - Proverbs 21:5          │
└─────────────────────────────────────────┘
```

---

## Styling

### Color Scheme

**Priority Colors:**
- 🔴 Urgent (4): Red (`bg-red-100 text-red-800 border-red-500`)
- 🟠 High (3): Orange (`bg-orange-100 text-orange-800 border-orange-500`)
- 🟡 Medium (2): Yellow (`bg-yellow-100 text-yellow-800 border-yellow-500`)
- 🟢 Low (1): Green (`bg-green-100 text-green-800 border-green-500`)

**Status Icons:**
- ⭕ Active: Gray circle
- ▶️ In Progress: Blue play icon
- ✅ Completed: Green checkmark

**Progress Bar:**
- 75%+: Green
- 50-74%: Blue
- 25-49%: Yellow
- 0-24%: Gray

### Typography
- Headers: Bold, large (`text-3xl font-bold`)
- Descriptions: Regular gray (`text-gray-700`)
- Scripture: Italic, indented (`italic text-sm`)
- Recommendations: Small, bulleted (`text-sm text-gray-700`)

---

## Customization

### Adding Custom Recommendations

Edit `getRecommendations()` function in `/app/actions/page.tsx`:

```typescript
const recommendations: Record<string, string[]> = {
  'debt': [
    'Your custom recommendation 1',
    'Your custom recommendation 2',
    // ...
  ],
  // Add more categories...
}
```

### Changing Priority Colors

Edit `priorityConfig` in `/components/actions/PriorityBadge.tsx`:

```typescript
const priorityConfig = {
  1: {
    label: 'Your Label',
    color: 'bg-yourColor-100 text-yourColor-800',
    icon: YourIcon,
  },
  // ...
}
```

### Adding More Filters

Edit filters array in `/app/actions/page.tsx`:

```typescript
{(['all', 'active', 'yourNewFilter'] as const).map((f) => (
  // Filter button...
))}
```

---

## Testing

### Manual Testing Checklist

- [ ] Navigate to `/actions`
- [ ] Click "Generate Action Items" button
- [ ] Verify action items are displayed
- [ ] Click status icon to mark in progress
- [ ] Click "Update progress" and enter percentage
- [ ] Verify progress bar updates
- [ ] Expand/collapse recommendations
- [ ] Filter by status (All, Active, In Progress, Completed)
- [ ] Dismiss an action item
- [ ] Verify stats update correctly
- [ ] Check mobile responsiveness

### API Testing

```bash
# Generate action items
curl -X POST http://localhost:3000/api/actions/generate \
  -H "Cookie: next-auth.session-token=YOUR_SESSION"

# Get action items
curl http://localhost:3000/api/actions \
  -H "Cookie: next-auth.session-token=YOUR_SESSION"

# Update action item
curl -X PATCH http://localhost:3000/api/actions \
  -H "Cookie: next-auth.session-token=YOUR_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"id":"ACTION_ID","status":"in_progress"}'
```

---

## Troubleshooting

### Issue: "No action items yet" after generation

**Cause:** Not enough budget data to analyze

**Solution:**
1. Go to `/income` and add income entries
2. Go to `/budget` and add expense entries
3. Go to `/giving` and add giving entries
4. Return to `/actions` and generate again

### Issue: Progress bar doesn't update

**Cause:** API call failed or invalid percentage

**Solution:**
1. Check browser console for errors
2. Ensure percentage is 0-100
3. Verify session is valid
4. Check API route logs

### Issue: Scripture not displaying

**Cause:** Scripture data not in database

**Solution:**
```bash
# Run seed script
npm run db:seed
```

---

## Future Enhancements

Potential additions:

1. **Custom Action Items** - Allow users to add their own actions
2. **Due Dates** - Set deadlines for action items
3. **Recurring Actions** - Monthly repeating actions
4. **Achievement Badges** - Gamification for completed actions
5. **Action History** - View past completed actions
6. **Sharing** - Share action plans with accountability partners
7. **Notifications** - Email/push reminders for actions
8. **AI Recommendations** - Enhanced recommendations using AI
9. **Category Deep-Dive** - Click category to see detailed analysis
10. **Export/Print** - PDF export of action plan

---

## File Structure

```
src/
├── app/
│   └── actions/
│       └── page.tsx                    ← Main actions page
├── components/
│   └── actions/
│       ├── ActionCard.tsx              ← Action item card component
│       ├── PriorityBadge.tsx           ← Priority badge component
│       └── ProgressBar.tsx             ← Progress bar component
└── hooks/
    └── useActions.ts                   ← Custom hook for actions management
```

---

## Summary

The Actions Page is a **complete, production-ready feature** that:

✅ Generates personalized action items based on budget analysis
✅ Displays priority-based, actionable recommendations
✅ Tracks progress with visual indicators
✅ Includes biblical encouragement
✅ Provides intuitive status management
✅ Features clean, responsive design
✅ Integrates seamlessly with existing API

**This is a key differentiator** - many budgeting apps show you data, but this app **tells you what to do about it** with biblical wisdom! 🙏

---

**Built with faith and wisdom for biblical stewardship**
