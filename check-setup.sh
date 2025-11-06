#!/bin/bash

# Biblical Stewardship Budget - Setup Check Script
# Run this to verify your environment is ready

echo "🔍 Checking your setup..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Found $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found${NC}"
    echo "  Install from: https://nodejs.org/"
    exit 1
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ Found npm $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found${NC}"
    exit 1
fi

# Check if node_modules exists
echo -n "Checking node_modules... "
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓ Dependencies installed${NC}"
else
    echo -e "${YELLOW}⚠ Dependencies not installed${NC}"
    echo "  Run: npm install --legacy-peer-deps"
fi

# Check .env.local
echo -n "Checking .env.local... "
if [ -f ".env.local" ]; then
    echo -e "${GREEN}✓ Found .env.local${NC}"

    # Check for required variables
    if grep -q "DATABASE_URL" .env.local && grep -q "NEXTAUTH_SECRET" .env.local; then
        echo -e "${GREEN}  ✓ Required variables set${NC}"
    else
        echo -e "${YELLOW}  ⚠ Missing required variables${NC}"
        echo "  Required: DATABASE_URL, NEXTAUTH_SECRET"
    fi
else
    echo -e "${RED}✗ .env.local not found${NC}"
    echo "  Run: cp .env.example .env.local"
    echo "  Then edit .env.local with your database credentials"
fi

# Check PostgreSQL
echo -n "Checking PostgreSQL... "
if command -v psql &> /dev/null; then
    PSQL_VERSION=$(psql --version | awk '{print $3}')
    echo -e "${GREEN}✓ Found PostgreSQL $PSQL_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ PostgreSQL not found locally${NC}"
    echo "  You can use a cloud database (Neon, Supabase, etc.)"
fi

# Check if Prisma client is generated
echo -n "Checking Prisma client... "
if [ -d "node_modules/.prisma/client" ]; then
    echo -e "${GREEN}✓ Prisma client generated${NC}"
else
    echo -e "${YELLOW}⚠ Prisma client not generated${NC}"
    echo "  Run: npx prisma generate"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Summary
if [ -f ".env.local" ] && [ -d "node_modules" ]; then
    echo -e "${GREEN}✓ Your environment looks good!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Make sure DATABASE_URL is set in .env.local"
    echo "  2. Run: npm run db:push"
    echo "  3. Run: npm run db:seed"
    echo "  4. Run: npm run dev"
    echo "  5. Visit: http://localhost:3000/register"
else
    echo -e "${YELLOW}⚠ Setup incomplete${NC}"
    echo ""
    echo "Complete these steps:"
    if [ ! -d "node_modules" ]; then
        echo "  1. npm install --legacy-peer-deps"
    fi
    if [ ! -f ".env.local" ]; then
        echo "  2. cp .env.example .env.local"
        echo "  3. Edit .env.local with your database URL"
    fi
    echo "  4. npm run db:push"
    echo "  5. npm run db:seed"
    echo "  6. npm run dev"
fi

echo ""
echo "📚 For detailed instructions, see QUICK_START.md"
echo ""
