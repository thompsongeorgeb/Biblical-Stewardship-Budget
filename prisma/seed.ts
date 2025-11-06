// Database Seed File
// Seeds the database with scripture content, budget rules, and scripture contexts

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // ============================================
  // 1. SEED STEWARDSHIP CONTENT (Scripture Verses)
  // ============================================
  console.log('Seeding stewardship content...')

  const scriptureContent = [
    // GIVING & GENEROSITY (20 verses)
    {
      contentType: 'verse',
      title: 'First Fruits Principle',
      content: 'Honor the Lord with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing, and your vats will brim over with new wine.',
      scriptureReference: 'Proverbs 3:9-10',
      category: 'giving',
      tags: ['tithe', 'blessing', 'firstfruits']
    },
    {
      contentType: 'verse',
      title: 'Cheerful Giving',
      content: 'Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.',
      scriptureReference: '2 Corinthians 9:7',
      category: 'giving',
      tags: ['attitude', 'cheerful', 'heart']
    },
    {
      contentType: 'verse',
      title: 'Tithing Blessing',
      content: 'Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this, says the Lord Almighty, and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it.',
      scriptureReference: 'Malachi 3:10',
      category: 'giving',
      tags: ['tithe', 'blessing', 'promise']
    },
    {
      contentType: 'verse',
      title: 'Treasures in Heaven',
      content: 'Do not store up for yourselves treasures on earth, where moths and vermin destroy, and where thieves break in and steal. But store up for yourselves treasures in heaven.',
      scriptureReference: 'Matthew 6:19-20',
      category: 'giving',
      tags: ['eternal', 'treasure', 'perspective']
    },
    {
      contentType: 'verse',
      title: 'Blessed to Give',
      content: 'In everything I did, I showed you that by this kind of hard work we must help the weak, remembering the words the Lord Jesus himself said: It is more blessed to give than to receive.',
      scriptureReference: 'Acts 20:35',
      category: 'giving',
      tags: ['blessing', 'generosity']
    },
    {
      contentType: 'verse',
      title: 'Generous Person Prospers',
      content: 'A generous person will prosper; whoever refreshes others will be refreshed.',
      scriptureReference: 'Proverbs 11:25',
      category: 'giving',
      tags: ['prosperity', 'generosity']
    },
    {
      contentType: 'verse',
      title: 'Rich in Good Deeds',
      content: 'Command them to do good, to be rich in good deeds, and to be generous and willing to share.',
      scriptureReference: '1 Timothy 6:18',
      category: 'giving',
      tags: ['good deeds', 'generosity', 'sharing']
    },
    {
      contentType: 'verse',
      title: 'Sowing and Reaping',
      content: 'Remember this: Whoever sows sparingly will also reap sparingly, and whoever sows generously will also reap generously.',
      scriptureReference: '2 Corinthians 9:6',
      category: 'giving',
      tags: ['sowing', 'reaping', 'generosity']
    },

    // DEBT & BORROWING (12 verses)
    {
      contentType: 'verse',
      title: 'Slavery of Debt',
      content: 'The rich rule over the poor, and the borrower is slave to the lender.',
      scriptureReference: 'Proverbs 22:7',
      category: 'debt',
      tags: ['warning', 'slavery', 'freedom']
    },
    {
      contentType: 'verse',
      title: 'Owe Nothing',
      content: 'Let no debt remain outstanding, except the continuing debt to love one another, for whoever loves others has fulfilled the law.',
      scriptureReference: 'Romans 13:8',
      category: 'debt',
      tags: ['principle', 'freedom', 'love']
    },
    {
      contentType: 'verse',
      title: 'Do Not Pledge',
      content: 'Do not be one who shakes hands in pledge or puts up security for debts; if you lack the means to pay, your very bed will be snatched from under you.',
      scriptureReference: 'Proverbs 22:26-27',
      category: 'debt',
      tags: ['warning', 'security', 'pledge']
    },
    {
      contentType: 'verse',
      title: 'Wicked Borrow and Do Not Repay',
      content: 'The wicked borrow and do not repay, but the righteous give generously.',
      scriptureReference: 'Psalm 37:21',
      category: 'debt',
      tags: ['repayment', 'righteousness']
    },
    {
      contentType: 'verse',
      title: 'Lend Not Borrow',
      content: 'The Lord will open the heavens, the storehouse of his bounty, to send rain on your land in season and to bless all the work of your hands. You will lend to many nations but will borrow from none.',
      scriptureReference: 'Deuteronomy 28:12',
      category: 'debt',
      tags: ['blessing', 'prosperity']
    },

    // SAVING & PLANNING (15 verses)
    {
      contentType: 'verse',
      title: 'Wise Store Up',
      content: 'In the house of the wise are stores of choice food and oil, but a foolish man devours all he has.',
      scriptureReference: 'Proverbs 21:20',
      category: 'saving',
      tags: ['wisdom', 'planning', 'foolishness']
    },
    {
      contentType: 'verse',
      title: 'Wealth Built Little by Little',
      content: 'Dishonest money dwindles away, but whoever gathers money little by little makes it grow.',
      scriptureReference: 'Proverbs 13:11',
      category: 'saving',
      tags: ['patience', 'steady', 'growth']
    },
    {
      contentType: 'verse',
      title: 'Diligent Plans Lead to Profit',
      content: 'The plans of the diligent lead to profit as surely as haste leads to poverty.',
      scriptureReference: 'Proverbs 21:5',
      category: 'saving',
      tags: ['planning', 'diligence', 'profit']
    },
    {
      contentType: 'verse',
      title: 'Learn from the Ant',
      content: 'Go to the ant, you sluggard; consider its ways and be wise! It has no commander, no overseer or ruler, yet it stores its provisions in summer and gathers its food at harvest.',
      scriptureReference: 'Proverbs 6:6-8',
      category: 'saving',
      tags: ['wisdom', 'preparation', 'diligence']
    },
    {
      contentType: 'verse',
      title: 'Count the Cost',
      content: 'Suppose one of you wants to build a tower. Won't you first sit down and estimate the cost to see if you have enough money to complete it?',
      scriptureReference: 'Luke 14:28',
      category: 'saving',
      tags: ['planning', 'wisdom', 'preparation']
    },

    // CONTENTMENT & TRUST (15 verses)
    {
      contentType: 'verse',
      title: 'Content in All Circumstances',
      content: 'I have learned to be content whatever the circumstances. I know what it is to be in need, and I know what it is to have plenty. I have learned the secret of being content in any and every situation.',
      scriptureReference: 'Philippians 4:11-12',
      category: 'contentment',
      tags: ['contentment', 'circumstances', 'peace']
    },
    {
      contentType: 'verse',
      title: 'Godliness with Contentment',
      content: 'But godliness with contentment is great gain. For we brought nothing into the world, and we can take nothing out of it.',
      scriptureReference: '1 Timothy 6:6-7',
      category: 'contentment',
      tags: ['godliness', 'contentment', 'gain']
    },
    {
      contentType: 'verse',
      title: 'Keep Life Free from Love of Money',
      content: 'Keep your lives free from the love of money and be content with what you have, because God has said, Never will I leave you; never will I forsake you.',
      scriptureReference: 'Hebrews 13:5',
      category: 'contentment',
      tags: ['money', 'contentment', 'promise']
    },
    {
      contentType: 'verse',
      title: 'Do Not Worry',
      content: 'Therefore I tell you, do not worry about your life, what you will eat or drink; or about your body, what you will wear. Is not life more than food, and the body more than clothes?',
      scriptureReference: 'Matthew 6:25',
      category: 'contentment',
      tags: ['worry', 'trust', 'provision']
    },
    {
      contentType: 'verse',
      title: 'God Will Meet All Needs',
      content: 'And my God will meet all your needs according to the riches of his glory in Christ Jesus.',
      scriptureReference: 'Philippians 4:19',
      category: 'contentment',
      tags: ['provision', 'trust', 'needs']
    },
    {
      contentType: 'verse',
      title: 'Love of Money is Root of Evil',
      content: 'For the love of money is a root of all kinds of evil. Some people, eager for money, have wandered from the faith and pierced themselves with many griefs.',
      scriptureReference: '1 Timothy 6:10',
      category: 'contentment',
      tags: ['warning', 'money', 'faith']
    },

    // WORK & PROVISION (12 verses)
    {
      contentType: 'verse',
      title: 'God Gives Ability',
      content: 'But remember the Lord your God, for it is he who gives you the ability to produce wealth, and so confirms his covenant, which he swore to your ancestors, as it is today.',
      scriptureReference: 'Deuteronomy 8:18',
      category: 'work',
      tags: ['provision', 'ability', 'remember']
    },
    {
      contentType: 'verse',
      title: 'Hard Work Brings Profit',
      content: 'All hard work brings a profit, but mere talk leads only to poverty.',
      scriptureReference: 'Proverbs 14:23',
      category: 'work',
      tags: ['diligence', 'profit', 'action']
    },
    {
      contentType: 'verse',
      title: 'Work as for the Lord',
      content: 'Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.',
      scriptureReference: 'Colossians 3:23',
      category: 'work',
      tags: ['excellence', 'purpose', 'lord']
    },
    {
      contentType: 'verse',
      title: 'Work to Eat',
      content: 'For even when we were with you, we gave you this rule: The one who is unwilling to work shall not eat.',
      scriptureReference: '2 Thessalonians 3:10',
      category: 'work',
      tags: ['responsibility', 'work ethic']
    },
    {
      contentType: 'verse',
      title: 'Diligent Hands Bring Wealth',
      content: 'Lazy hands make for poverty, but diligent hands bring wealth.',
      scriptureReference: 'Proverbs 10:4',
      category: 'work',
      tags: ['diligence', 'laziness', 'wealth']
    },

    // STEWARDSHIP & FAITHFULNESS (12 verses)
    {
      contentType: 'verse',
      title: 'Stewards Must Be Faithful',
      content: 'Now it is required that those who have been given a trust must prove faithful.',
      scriptureReference: '1 Corinthians 4:2',
      category: 'stewardship',
      tags: ['faithful', 'trust', 'responsibility']
    },
    {
      contentType: 'verse',
      title: 'Faithful in Little',
      content: 'Whoever can be trusted with very little can also be trusted with much, and whoever is dishonest with very little will also be dishonest with much.',
      scriptureReference: 'Luke 16:10',
      category: 'stewardship',
      tags: ['faithful', 'trust', 'character']
    },
    {
      contentType: 'verse',
      title: 'Well Done Good and Faithful',
      content: 'His master replied, Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things. Come and share your masters happiness!',
      scriptureReference: 'Matthew 25:21',
      category: 'stewardship',
      tags: ['faithful', 'reward', 'approval']
    },
    {
      contentType: 'verse',
      title: 'Use Your Gifts',
      content: 'Each of you should use whatever gift you have received to serve others, as faithful stewards of Gods grace in its various forms.',
      scriptureReference: '1 Peter 4:10',
      category: 'stewardship',
      tags: ['gifts', 'service', 'steward']
    },
    {
      contentType: 'verse',
      title: 'The Earth is the Lords',
      content: 'The earth is the Lords, and everything in it, the world, and all who live in it.',
      scriptureReference: 'Psalm 24:1',
      category: 'stewardship',
      tags: ['ownership', 'lordship']
    },
  ]

  for (const content of scriptureContent) {
    await prisma.stewardshipContent.upsert({
      where: {
        id: content.scriptureReference, // Use reference as unique identifier
      },
      update: {},
      create: content,
    })
  }

  console.log(`✓ Seeded ${scriptureContent.length} scripture verses`)

  // ============================================
  // 2. SEED SCRIPTURE CONTEXTS (Context-Aware Display)
  // ============================================
  console.log('Seeding scripture contexts...')

  const scriptureContexts = [
    {
      contextType: 'giving_low',
      conditionLogic: { givingPercentage: { lt: 10 } },
      scriptureText: 'Honor the Lord with your wealth, with the firstfruits of all your crops',
      scriptureReference: 'Proverbs 3:9',
      encouragementType: 'wisdom',
      priority: 3,
    },
    {
      contextType: 'debt_high',
      conditionLogic: { debtToIncomeRatio: { gt: 0.4 } },
      scriptureText: 'The rich rule over the poor, and the borrower is slave to the lender',
      scriptureReference: 'Proverbs 22:7',
      encouragementType: 'warning',
      priority: 4,
    },
    {
      contextType: 'savings_low',
      conditionLogic: { savingsRate: { lt: 5 } },
      scriptureText: 'In the house of the wise are stores of choice food and oil, but a foolish man devours all he has',
      scriptureReference: 'Proverbs 21:20',
      encouragementType: 'wisdom',
      priority: 3,
    },
    {
      contextType: 'overspending_chronic',
      conditionLogic: { consecutiveMonthsOverBudget: { gte: 3 } },
      scriptureText: 'The plans of the diligent lead to profit as surely as haste leads to poverty',
      scriptureReference: 'Proverbs 21:5',
      encouragementType: 'warning',
      priority: 3,
    },
    {
      contextType: 'stewardship_excellent',
      conditionLogic: {
        and: [
          { givingPercentage: { gte: 10 } },
          { savingsRate: { gte: 10 } },
          { isOverBudget: false }
        ]
      },
      scriptureText: 'Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things',
      scriptureReference: 'Matthew 25:23',
      encouragementType: 'encouragement',
      priority: 1,
    },
    {
      contextType: 'no_emergency_fund',
      conditionLogic: { emergencyFundMonths: { lt: 3 } },
      scriptureText: 'Go to the ant, you sluggard; consider its ways and be wise! It stores its provisions in summer and gathers its food at harvest',
      scriptureReference: 'Proverbs 6:6-8',
      encouragementType: 'wisdom',
      priority: 3,
    },
  ]

  for (const context of scriptureContexts) {
    await prisma.scriptureContext.create({
      data: context,
    })
  }

  console.log(`✓ Seeded ${scriptureContexts.length} scripture contexts`)

  // ============================================
  // 3. SEED BUDGET RULES (Action Plan System)
  // ============================================
  console.log('Seeding budget rules...')

  const budgetRules = [
    {
      ruleName: 'High Debt-to-Income Ratio',
      ruleType: 'debt',
      conditionLogic: { debtToIncomeRatio: { gt: 0.4 } },
      tipText: 'Your debt payments are consuming a significant portion of your income. Consider using the debt snowball or avalanche method to pay down debt aggressively. Aim to get your debt-to-income ratio below 35%.',
      scriptureReference: 'Proverbs 22:7',
      priority: 4,
    },
    {
      ruleName: 'Giving Below Tithe',
      ruleType: 'giving',
      conditionLogic: { givingPercentage: { lt: 10 } },
      tipText: 'Consider working toward the biblical tithe of 10%. Start where you are and gradually increase your giving as God provides.',
      scriptureReference: 'Proverbs 3:9-10',
      priority: 3,
    },
    {
      ruleName: 'Category Over Budget',
      ruleType: 'overspending',
      conditionLogic: { categoryOverages: { not: [] } },
      tipText: 'Review your spending in categories where you are over budget. Look for opportunities to reduce expenses or adjust your budget allocations.',
      scriptureReference: 'Proverbs 21:5',
      priority: 2,
    },
    {
      ruleName: 'No Emergency Fund',
      ruleType: 'savings',
      conditionLogic: { emergencyFundMonths: { lt: 3 } },
      tipText: 'Build an emergency fund of 3-6 months of expenses. Start by saving $1,000 as a starter emergency fund, then work toward the full amount.',
      scriptureReference: 'Proverbs 21:20',
      priority: 3,
    },
    {
      ruleName: 'Low Savings Rate',
      ruleType: 'savings',
      conditionLogic: { savingsRate: { lt: 10 } },
      tipText: 'Try to save at least 10% of your income. Even small amounts add up over time. Consider automating your savings.',
      scriptureReference: 'Proverbs 13:11',
      priority: 2,
    },
    {
      ruleName: 'Excellent Stewardship',
      ruleType: 'encouragement',
      conditionLogic: {
        and: [
          { givingPercentage: { gte: 10 } },
          { savingsRate: { gte: 10 } },
          { debtToIncomeRatio: { lt: 0.35 } },
          { isOverBudget: false }
        ]
      },
      tipText: 'You are demonstrating excellent stewardship! Keep up the faithful management of Gods resources. Consider how you can increase your giving or help others learn biblical financial principles.',
      scriptureReference: 'Matthew 25:23',
      priority: 1,
    },
  ]

  for (const rule of budgetRules) {
    await prisma.budgetRule.create({
      data: rule,
    })
  }

  console.log(`✓ Seeded ${budgetRules.length} budget rules`)

  console.log('✓ Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
