import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard, CalendarCheck, User, Wallet, Clapperboard, Briefcase, Compass, GraduationCap,
  MoonStar, Repeat, CalendarClock, Target, Users, NotebookPen, HeartPulse, FolderLock,
  Landmark, Receipt, ArrowDownToLine, ArrowUpFromLine, ArrowLeftRight, PiggyBank, Tags, Bell, RefreshCw, CreditCard, LineChart, BarChart3,
  Store, Share2, Lightbulb, CalendarDays, KanbanSquare, FileText, Library, Clapperboard as Studio,
  FolderKanban, ListTodo, PackageOpen, ShoppingBag, UserCheck, UserPlus, ShoppingCart, Wrench, Archive,
  Map, Flag, FolderGit2, History, FileUser, Building2, Network, BadgeCheck,
  Route, BookOpen, BookMarked, ListChecks, Hammer, LibraryBig, StickyNote, TrendingUp, Languages, Terminal,
} from 'lucide-react'

export interface PageDef { slug: string; title: string; icon: LucideIcon; blurb: string }
export interface SectionDef { slug: string; title: string; icon: LucideIcon; blurb: string; pages: PageDef[] }

export const SECTIONS: SectionDef[] = [
  {
    slug: 'personal', title: 'Personal', icon: User,
    blurb: 'Faith, habits, health, and the people in your life.',
    pages: [
      { slug: 'muslim-daily', title: 'Muslim Daily', icon: MoonStar, blurb: 'Daily prayers, Quran reading, and reflection.' },
      { slug: 'habits', title: 'Habits', icon: Repeat, blurb: 'Build and track daily habits.' },
      { slug: 'routines', title: 'Routines', icon: CalendarClock, blurb: 'Morning, work, and evening routines.' },
      { slug: 'goals', title: 'Goals', icon: Target, blurb: 'Personal goals and milestones.' },
      { slug: 'people', title: 'People', icon: Users, blurb: 'Family, friends, and relationships.' },
      { slug: 'notes-journal', title: 'Notes & Journal', icon: NotebookPen, blurb: 'Private notes and daily reflections.' },
      { slug: 'health-fitness', title: 'Health & Fitness', icon: HeartPulse, blurb: 'Sleep, energy, workouts, and wellbeing.' },
      { slug: 'documents', title: 'Personal Documents', icon: FolderLock, blurb: 'Important documents and records.' },
    ],
  },
  {
    slug: 'finance', title: 'Finance', icon: Wallet,
    blurb: 'Personal money only: accounts, budgets, and goals.',
    pages: [
      { slug: 'accounts', title: 'Accounts', icon: Landmark, blurb: 'Bank accounts, cards, and wallets.' },
      { slug: 'transactions', title: 'Transactions', icon: Receipt, blurb: 'Full transaction history.' },
      { slug: 'income', title: 'Income', icon: ArrowDownToLine, blurb: 'Salary and other money coming in.' },
      { slug: 'expenses', title: 'Expenses', icon: ArrowUpFromLine, blurb: 'Where the money goes.' },
      { slug: 'transfers', title: 'Transfers', icon: ArrowLeftRight, blurb: 'Move money between accounts.' },
      { slug: 'budget', title: 'Budget', icon: PiggyBank, blurb: 'Spending plan by category.' },
      { slug: 'categories', title: 'Categories', icon: Tags, blurb: 'Organize income and spending.' },
      { slug: 'bills-payments', title: 'Bills & Payments', icon: Bell, blurb: 'Bills and upcoming payments.' },
      { slug: 'subscriptions', title: 'Subscriptions', icon: RefreshCw, blurb: 'Recurring services and renewals.' },
      { slug: 'savings-goals', title: 'Savings Goals', icon: Target, blurb: 'Savings targets and progress.' },
      { slug: 'debts', title: 'Debts', icon: CreditCard, blurb: 'Loans and amounts owed.' },
      { slug: 'investments', title: 'Investments', icon: LineChart, blurb: 'Optional investment tracking.' },
      { slug: 'reports', title: 'Reports', icon: BarChart3, blurb: 'Spending and income reports.' },
    ],
  },
  {
    slug: 'content', title: 'Content', icon: Clapperboard,
    blurb: 'Content production across brands and platforms.',
    pages: [
      { slug: 'channels-brands', title: 'Channels & Brands', icon: Store, blurb: 'Your brands and the channels under them.' },
      { slug: 'platforms', title: 'Platforms', icon: Share2, blurb: 'The platforms each brand publishes to.' },
      { slug: 'ideas', title: 'Ideas', icon: Lightbulb, blurb: 'Capture and organize content ideas.' },
      { slug: 'content-calendar', title: 'Content Calendar', icon: CalendarDays, blurb: 'Plan what publishes when.' },
      { slug: 'content-pipeline', title: 'Content Pipeline', icon: KanbanSquare, blurb: 'Move content from idea to done.' },
      { slug: 'scripts', title: 'Scripts', icon: FileText, blurb: 'Scripts, drafts, and outlines.' },
      { slug: 'resources', title: 'Resources', icon: Library, blurb: 'References, templates, and assets.' },
      { slug: 'production-studio', title: 'Production Studio', icon: Studio, blurb: 'Record, edit, and produce content.' },
      { slug: 'analytics', title: 'Analytics', icon: BarChart3, blurb: 'Performance across brands and platforms.' },
    ],
  },
  {
    slug: 'business', title: 'Business', icon: Briefcase,
    blurb: 'Projects, products, customers, and sales.',
    pages: [
      { slug: 'projects', title: 'Projects', icon: FolderKanban, blurb: 'Delivery projects and client work.' },
      { slug: 'tasks', title: 'Tasks', icon: ListTodo, blurb: 'Business tasks and to-dos.' },
      { slug: 'products', title: 'Products', icon: PackageOpen, blurb: 'Products in development and live.' },
      { slug: 'shops', title: 'Shops', icon: ShoppingBag, blurb: 'Your shops and storefronts.' },
      { slug: 'customers', title: 'Customers', icon: UserCheck, blurb: 'Customer list and relationships.' },
      { slug: 'leads', title: 'Leads', icon: UserPlus, blurb: 'New opportunities to follow up.' },
      { slug: 'sales-orders', title: 'Sales & Orders', icon: ShoppingCart, blurb: 'Sales and order tracking.' },
      { slug: 'services', title: 'Services', icon: Wrench, blurb: 'Services you offer.' },
      { slug: 'business-resources', title: 'Business Resources', icon: Archive, blurb: 'Documents, templates, and references.' },
      { slug: 'reports', title: 'Reports', icon: BarChart3, blurb: 'Business performance reports.' },
    ],
  },
  {
    slug: 'career', title: 'Career', icon: Compass,
    blurb: 'Roadmap, skills, portfolio, and applications.',
    pages: [
      { slug: 'roadmap', title: 'Career Roadmap', icon: Map, blurb: 'The path to your target roles.' },
      { slug: 'goals', title: 'Career Goals', icon: Flag, blurb: 'Career goals and milestones.' },
      { slug: 'skills', title: 'Skills & Competencies', icon: Wrench, blurb: 'Technical skills and proficiency.' },
      { slug: 'portfolio', title: 'Portfolio & Projects', icon: FolderGit2, blurb: 'Projects and proof of work.' },
      { slug: 'experience', title: 'Experience', icon: History, blurb: 'Roles and work history.' },
      { slug: 'cv-profile', title: 'CV & Professional Profile', icon: FileUser, blurb: 'Your CV and public profiles.' },
      { slug: 'job-applications', title: 'Job Applications', icon: FileText, blurb: 'Applications and their status.' },
      { slug: 'companies', title: 'Companies', icon: Building2, blurb: 'Target companies to watch.' },
      { slug: 'networking', title: 'Networking', icon: Network, blurb: 'People and conversations to maintain.' },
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
