-- Biblical Stewardship Budgeting App Database Schema
-- Based on Dr. Thompson's existing Excel budget structure

-- Users table for authentication and settings
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Budget periods (monthly tracking)
CREATE TABLE budget_periods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    month INTEGER NOT NULL,
    year INTEGER NOT NULL,
    starting_balance DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, month, year)
);

-- Income categories and sources
CREATE TABLE income_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    source_type VARCHAR(100) NOT NULL, -- 'employment', 'retirement', 'social_security', 'transfer', 'other'
    is_taxable BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Monthly income entries
CREATE TABLE income_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_period_id UUID REFERENCES budget_periods(id) ON DELETE CASCADE,
    income_source_id UUID REFERENCES income_sources(id) ON DELETE CASCADE,
    amount DECIMAL(12,2) NOT NULL,
    notes TEXT,
    date_received DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Expense categories with percentage-based budgeting
CREATE TABLE expense_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category_type VARCHAR(100) NOT NULL, -- 'giving', 'housing', 'transportation', etc.
    budget_percentage DECIMAL(5,2) DEFAULT 0, -- Percentage of net spendable income
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subcategories within main categories
CREATE TABLE expense_subcategories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES expense_categories(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    budgeted_amount DECIMAL(12,2) DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Monthly expense entries
CREATE TABLE expense_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_period_id UUID REFERENCES budget_periods(id) ON DELETE CASCADE,
    subcategory_id UUID REFERENCES expense_subcategories(id) ON DELETE CASCADE,
    amount DECIMAL(12,2) NOT NULL,
    description TEXT,
    transaction_date DATE,
    payment_method VARCHAR(100), -- 'check', 'credit_card', 'cash', 'transfer'
    check_number VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Investment/Savings accounts tracking
CREATE TABLE investment_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    account_name VARCHAR(255) NOT NULL,
    account_type VARCHAR(100) NOT NULL, -- 'savings', 'checking', 'investment', 'retirement'
    institution VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Monthly investment/savings balances
CREATE TABLE account_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_period_id UUID REFERENCES budget_periods(id) ON DELETE CASCADE,
    account_id UUID REFERENCES investment_accounts(id) ON DELETE CASCADE,
    balance DECIMAL(15,2) NOT NULL,
    as_of_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(budget_period_id, account_id)
);

-- Giving/Tithing tracking (separate table for spiritual focus)
CREATE TABLE giving_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    budget_period_id UUID REFERENCES budget_periods(id) ON DELETE CASCADE,
    giving_type VARCHAR(100) NOT NULL, -- 'tithe', 'offering', 'missions', 'charity'
    recipient VARCHAR(255),
    amount DECIMAL(12,2) NOT NULL,
    payment_method VARCHAR(100),
    check_number VARCHAR(50),
    notes TEXT,
    date_given DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Biblical encouragement and stewardship content
CREATE TABLE stewardship_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_type VARCHAR(100) NOT NULL, -- 'verse', 'quote', 'principle'
    title VARCHAR(255),
    content TEXT NOT NULL,
    scripture_reference VARCHAR(255),
    category VARCHAR(100), -- 'giving', 'saving', 'spending', 'contentment'
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User preferences and settings
CREATE TABLE user_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    setting_key VARCHAR(255) NOT NULL,
    setting_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, setting_key)
);

-- Default budget categories based on Dr. Thompson's structure
INSERT INTO expense_categories (name, category_type, budget_percentage, sort_order) VALUES
('Giving & Tithing', 'giving', 10.00, 1),
('Housing', 'housing', 30.00, 2),
('Transportation', 'transportation', 12.00, 3),
('Educational/Business', 'education_business', 10.00, 4),
('Installment Debt', 'debt', 10.00, 5),
('Savings/Investments', 'savings', 10.00, 6),
('Entertainment/Recreation', 'entertainment', 5.00, 7),
('Personal Care', 'personal_care', 5.00, 8),
('Risk Management/Medical', 'medical', 5.00, 9),
('Miscellaneous', 'miscellaneous', 3.00, 10);

-- Sample stewardship content
INSERT INTO stewardship_content (content_type, title, content, scripture_reference, category) VALUES
('verse', 'First Fruits Principle', 'Honor the Lord with your wealth, with the firstfruits of all your crops', 'Proverbs 3:9', 'giving'),
('verse', 'Faithful Stewardship', 'Whoever can be trusted with very little can also be trusted with much', 'Luke 16:10', 'saving'),
('verse', 'God''s Provision', 'And my God will meet all your needs according to the riches of his glory in Christ Jesus', 'Philippians 4:19', 'contentment'),
('principle', 'Percentage-Based Giving', 'The tithe (10%) is a starting point for giving, representing our acknowledgment that everything belongs to God', NULL, 'giving'),
('principle', 'Emergency Fund Priority', 'Having 3-6 months of expenses saved provides peace and demonstrates wise stewardship', NULL, 'saving');