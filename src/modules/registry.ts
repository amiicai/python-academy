import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard, CalendarCheck, User, Wallet, Clapperboard, Briefcase, Compass, GraduationCap,
  MoonStar, Repeat, HeartPulse, Dumbbell, NotebookPen, Users, Home, FolderLock,
  Landmark, ArrowDownToLine, ArrowUpFromLine, PiggyBank, Receipt, CreditCard, LineChart, Target, Scale, BarChart3, RefreshCw,
  Store, Lightbulb, FileText, CalendarDays, ListChecks, Send, Share2, CheckCheck,
  Package, PackageOpen, UserPlus, Handshake, KanbanSquare, FolderKanban, ListTodo, CalendarClock,
  Map, Wrench, FolderGit2, Trophy, FileUser, Network, SearchCheck, MessagesSquare, BadgeCheck,
  Route, BookOpen, Library, BookMarked, Hammer, LibraryBig, StickyNote, TrendingUp, Languages, Terminal,
} from 'lucide-react'

export interface PageDef { slug: string; title: string; icon: LucideIcon; blurb: string }
export interface SectionDef { slug: string; title: string; icon: LucideIcon; blurb: string; pages: PageDef[] }

export const SECTIONS: SectionDef[] = [
  {
    slug: 'personal', title: 'Personal', icon: User,
    blurb: 'Faith, habits, health, and home life.',
    pages: [
      { slug: 'muslim-daily', title: 'Muslim Daily', icon: MoonStar, blurb: 'Daily prayers, Quran reading, and reflection.' },
      { slug: 'habits', title: 'Habits & Routines', icon: Repeat, blurb: 'Build and track daily habits and routines.' },
      { slug: 'health', title: 'Health & Wellness', icon: HeartPulse, blurb: 'Sleep, energy, and overall wellbeing.' },
      { slug: 'fitness', title: 'Fitness', icon: Dumbbell, blurb: 'Workouts, activity, and physical goals.' },
      { slug: 'journal', title: 'Personal Journal', icon: NotebookPen, blurb: 'Private notes and daily reflections.' },
      { slug: 'family', title: 'Family & Relationships', icon: Users, blurb: 'The people who matter and time with them.' },
      { slug: 'home', title: 'Home Management', icon: Home, blurb: 'Household tasks, maintenance, and errands.' },
      { slug: 'documents', title: 'Documents & Records', icon: FolderLock, blurb: 'Important documents and personal records.' },
    ],
  },
  {
    slug: 'finance', title: 'Finance', icon: Wallet,
    blurb: 'Personal money: accounts, budgets, and goals.',
    pages: [
      { slug: 'accounts', title: 'Accounts', icon: Landmark, blurb: 'Bank accounts, cards, and wallets.' },
      { slug: 'income', title: 'Income', icon: ArrowDownToLine, blurb: 'Salary and other money coming in.' },
      { slug: 'expenses', title: 'Expenses', icon: ArrowUpFromLine, blurb: 'Where the money goes.' },
      { slug: 'budgets', title: 'Budgets', icon: PiggyBank, blurb: 'Spending plans by category.' },
      { slug: 'transactions', title: 'Transactions', icon: Receipt, blurb: 'Full transaction history.' },
      { slug: 'savings', title: 'Savings', icon: PiggyBank, blurb: 'Savings balances and targets.' },
      { slug: 'debts', title: 'Debts', icon: CreditCard, blurb: 'Loans and amounts owed.' },
      { slug: 'investments', title: 'Investments (Optional)', icon: LineChart, blurb: 'Investment tracking, optional for Phase 2.' },
      { slug: 'goals', title: 'Financial Goals', icon: Target, blurb: 'Money goals and milestones.' },
      { slug: 'net-worth', title: 'Net Worth', icon: Scale, blurb: 'Assets minus debts over time.' },
      { slug: 'reports', title: 'Reports', icon: BarChart3, blurb: 'Spending and income reports.' },
      { slug: 'recurring', title: 'Recurring & Subscriptions', icon: RefreshCw, blurb: 'Bills, renewals, and subscriptions.' },
    ],
  },
  {
    slug: 'content', title: 'Content', icon: Clapperboard,
    blurb: 'Content production across brands and platforms.',
    pages: [
      { slug: 'brands', title: 'Brands', icon: Store, blurb: 'Manage multiple content brands.' },
      { slug: 'ideas', title: 'Ideas Bank', icon: Lightbulb, blurb: 'Capture and organize content ideas.' },
      { slug: 'scripts', title: 'Script & Draft', icon: FileText, blurb: 'Scripts, drafts, and outlines.' },
      { slug: 'calendar', title: 'Content Calendar', icon: CalendarDays, blurb: 'Plan what publishes when.' },
      { slug: 'production', title: 'Production Tracker', icon: ListChecks, blurb: 'Move content from idea to done.' },
      { slug: 'publishing', title: 'Publishing Queue', icon: Send, blurb: 'Scheduled and queued posts.' },
      { slug: 'analytics', title: 'Analytics', icon: BarChart3, blurb: 'Performance across platforms.' },
      { slug: 'multi-platform', title: 'Multi-Platform Posting', icon: Share2, blurb: 'Publish to every platform from one place.' },
      { slug: 'review', title: 'Review & Approvals', icon: CheckCheck, blurb: 'Review content before it goes out.' },
    ],
  },
  {
    slug: 'business', title: 'Business', icon: Briefcase,
    blurb: 'Offers, clients, deals, and strategy.',
    pages: [
      { slug: 'ideas', title: 'Ideas & Validation', icon: Lightbulb, blurb: 'Business ideas and how to validate them.' },
      { slug: 'offers', title: 'Offers & Services', icon: Package, blurb: 'What you sell and how it is packaged.' },
      { slug: 'products', title: 'Products', icon: PackageOpen, blurb: 'Products in development and live.' },
      { slug: 'clients', title: 'Clients', icon: Users, blurb: 'Client list and relationships.' },
      { slug: 'leads', title: 'Leads', icon: UserPlus, blurb: 'New opportunities to follow up.' },
      { slug: 'deals', title: 'Deals', icon: Handshake, blurb: 'Active deals and their status.' },
      { slug: 'pipeline', title: 'Sales Pipeline', icon: KanbanSquare, blurb: 'From lead to closed deal.' },
      { slug: 'projects', title: 'Projects', icon: FolderKanban, blurb: 'Delivery projects for clients.' },
      { slug: 'tasks', title: 'Tasks', icon: ListTodo, blurb: 'Business tasks and to-dos.' },
      { slug: 'meetings', title: 'Meetings', icon: CalendarClock, blurb: 'Meeting notes and follow-ups.' },
      { slug: 'strategy', title: 'Strategy', icon: Compass, blurb: 'Direction, bets, and quarterly focus.' },
    ],
  },
  {
    slug: 'career', title: 'Career', icon: Compass,
    blurb: 'Skills, portfolio, and job search.',
    pages: [
      { slug: 'plan', title: 'Career Plan', icon: Map, blurb: 'Target roles and the path to them.' },
      { slug: 'skills', title: 'Skills', icon: Wrench, blurb: 'Technical skills and proficiency.' },
      { slug: 'portfolio', title: 'Portfolio', icon: FolderGit2, blurb: 'Projects and proof of work.' },
      { slug: 'achievements', title: 'Achievements', icon: Trophy, blurb: 'Wins worth mentioning.' },
      { slug: 'applications', title: 'Applications', icon: FileUser, blurb: 'Job applications and their status.' },
      { slug: 'networking', title: 'Networking', icon: Network, blurb: 'People and conversations to maintain.' },
      { slug: 'job-tracker', title: 'Job Tracker', icon: SearchCheck, blurb: 'Track openings and follow-ups.' },
      { slug: 'interviews', title: 'Interviews', icon: MessagesSquare, blurb: 'Interview prep and notes.' },
      { slug: 'certifications', title: 'Certifications', icon: BadgeCheck, blurb: 'Certificates earned and planned.' },
    ],
  },
  {
    slug: 'learning', title: 'Learning', icon: GraduationCap,
    blurb: 'Courses, practice, and skills. Python Academy lives here.',
    pages: [
      { slug: 'paths', title: 'Learning Paths', icon: Route, blurb: 'Structured paths across subjects.' },
      { slug: 'courses', title: 'Courses', icon: BookOpen, blurb: 'Courses in progress and completed.' },
      { slug: 'subjects', title: 'Subjects', icon: Library, blurb: 'Subjects you are studying.' },
      { slug: 'lessons', title: 'Lessons', icon: BookMarked, blurb: 'Individual lessons and materials.' },
      { slug: 'exercises', title: 'Exercises & Quizzes', icon: ListChecks, blurb: 'Practice exercises and quiz results.' },
      { slug: 'practice', title: 'Projects & Practice', icon: Hammer, blurb: 'Hands-on projects and drills.' },
      { slug: 'resources', title: 'Resources Library', icon: LibraryBig, blurb: 'Books, links, and references.' },
      { slug: 'notes', title: 'Notes & Flashcards', icon: StickyNote, blurb: 'Study notes and flashcards.' },
      { slug: 'schedule', title: 'Study Schedule', icon: CalendarClock, blurb: 'Planned study sessions.' },
      { slug: 'skills', title: 'Skills Tracker', icon: TrendingUp, blurb: 'Skill growth over time.' },
      { slug: 'english', title: 'English Learning', icon: Languages, blurb: 'Vocabulary and language practice.' },
      { slug: 'python-academy', title: 'Python Academy', icon: Terminal, blurb: 'The full Python learning app, live with your real progress.' },
    ],
  },
]

export const SECTION_MAP: Record<string, SectionDef> = Object.fromEntries(SECTIONS.map(s => [s.slug, s]))

export function pageOf(section: SectionDef, slug: string): PageDef | undefined {
  return section.pages.find(p => p.slug === slug)
}
