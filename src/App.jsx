import React, { useState } from 'react';
import {
  UserPlus,
  UserMinus,
  Laptop,
  KeyRound,
  GraduationCap,
  CheckCircle2,
  ShieldAlert,
  PackageCheck,
  FolderSync,
  RefreshCw,
  FileCheck2,
  ArrowRight,
  Sparkles,
  Layers,
  ClipboardCheck,
  Building2,
  ShieldCheck,
  History,
  Link2,
  Menu,
  X,
  RotateCcw,
  Users,
  Briefcase,
  Clock
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Interactive Lifecycle Mode Switcher ('onboarding' | 'offboarding')
  const [heroTrack, setHeroTrack] = useState('onboarding');

  // Dual-Track 6-Step Pipeline Explorer State
  const [selectedOnboardingIdx, setSelectedOnboardingIdx] = useState(0);
  const [selectedOffboardingIdx, setSelectedOffboardingIdx] = useState(0);

  // Interactive One-Click Departure Simulator State
  const [departureRunState, setDepartureRunState] = useState('idle'); // 'idle' | 'running' | 'sealed'

  // Interactive HR & IT Savings & Recovery Calculator State
  const [annualTransitions, setAnnualTransitions] = useState(120);

  // Interactive 3-Stage Enterprise Expansion Roadmap State
  const [expansionPhase, setExpansionPhase] = useState(0);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const executeOneClickOffboarding = () => {
    setDepartureRunState('running');
    setTimeout(() => {
      setDepartureRunState('sealed');
    }, 1500);
  };

  const onboardingSteps = [
    {
      num: '01',
      title: 'Employee Hired',
      icon: UserPlus,
      badge: 'HR Trigger',
      headline: 'Offer signed in HR — Reilea starts every task automatically.',
      detail:
        'The moment HR marks a candidate as hired, Reilea captures their role, department, start date, and manager—eliminating manual kickoff emails and forgotten spreadsheets.'
    },
    {
      num: '02',
      title: 'Accounts Created',
      icon: Users,
      badge: 'Instant Setup',
      headline: 'Work email, chat, and core company accounts created in seconds.',
      detail:
        'Reilea sets up the new hire’s company email, messaging profile, and directory listing automatically without IT typing details by hand.'
    },
    {
      num: '03',
      title: 'Laptop Assigned',
      icon: Laptop,
      badge: 'Hardware Ready',
      headline: 'Right computer ordered, configured, and tracked to their doorstep.',
      detail:
        'Automatically assigns the proper MacBook or Windows laptop for their role, logs the serial number in your equipment registry, and tracks courier delivery before Day 1.'
    },
    {
      num: '04',
      title: 'Permissions Granted',
      icon: KeyRound,
      badge: 'Role-Based Access',
      headline: 'Exact department apps unlocked with manager approval.',
      detail:
        'Sales gets CRM access, Finance gets billing tools, and Engineering gets developer workspaces—approved in one click so nobody wastes their first week asking for passwords.'
    },
    {
      num: '05',
      title: 'Training Assigned',
      icon: GraduationCap,
      badge: 'Compliance & Culture',
      headline: 'Security awareness, company handbook, and role training queued.',
      detail:
        'Automatically enrolls the new employee in required welcome courses and tracks completion so HR never has to chase signatures.'
    },
    {
      num: '06',
      title: 'Day-1 Ready',
      icon: CheckCircle2,
      badge: '100% Productive',
      headline: 'Every account, device, permission, and course verified before 9:00 AM.',
      detail:
        'Both HR and IT receive a green readiness confirmation before the employee logs in on their first morning—delivering an unforgettable welcome experience.'
    }
  ];

  const offboardingSteps = [
    {
      num: '01',
      title: 'Departure Logged',
      icon: UserMinus,
      badge: 'HR Exit Trigger',
      headline: 'Resignation or termination entered once — every department synced.',
      detail:
        'HR sets the exact departure date and time. Reilea coordinates IT, Security, Finance, and the employee’s manager without frantic last-minute messages.'
    },
    {
      num: '02',
      title: 'Remove Access',
      icon: ShieldAlert,
      badge: 'Zero Security Gaps',
      headline: 'Every app, email, and system login shut off simultaneously.',
      detail:
        'At the exact departure minute, Reilea revokes access across every connected work tool—ensuring former staff never retain lingering company logins.'
    },
    {
      num: '03',
      title: 'Collect Equipment',
      icon: PackageCheck,
      badge: 'Asset Recovery',
      headline: 'Pre-paid return box dispatched and laptop serial tracked back.',
      detail:
        'Automatically sends a return shipping kit to remote or office employees, tracks courier status, and confirms when laptops, monitors, and badges arrive back at IT.'
    },
    {
      num: '04',
      title: 'Transfer Documents',
      icon: FolderSync,
      badge: 'Zero Lost Work',
      headline: 'Work files, folders, and customer handoffs moved to their manager.',
      detail:
        'Safely transfers ownership of cloud drives, shared folders, and ongoing project files to the departing employee’s supervisor so critical work is never stranded.'
    },
    {
      num: '05',
      title: 'Recover Licenses',
      icon: RefreshCw,
      badge: 'Instant Cost Savings',
      headline: 'Paid software seats reclaimed immediately for the next hire.',
      detail:
        'Unassigns expensive software subscriptions the moment someone leaves—stopping your company from paying thousands of dollars for empty seats.'
    },
    {
      num: '06',
      title: 'Complete Audit',
      icon: FileCheck2,
      badge: '100% Proof Sealed',
      headline: 'Timestamped proof of every revoked login, returned laptop, and file transfer.',
      detail:
        'Generates a clean, permanent offboarding audit record showing exactly when access ended and assets returned—ready for compliance and leadership review.'
    }
  ];

  const expansionRoadmap = [
    {
      phase: 'Stage 01 — Core Foundation',
      title: 'Employee Lifecycle Automation',
      headline: 'Connect HR and IT to automate every hire and departure from start to finish.',
      description:
        'Eliminate manual onboarding checklists and risky offboarding delays. Every account, laptop, permission, training course, file transfer, and license recovery happens on schedule automatically.'
    },
    {
      phase: 'Stage 02 — Hardware Command',
      title: 'Complete IT Asset Management',
      headline: 'Know who holds every laptop, monitor, and company device across every office.',
      description:
        'Track device serial numbers, warranty dates, repair history, and spare inventory in one living registry—automatically linking hardware assignments to employee hires and departures.'
    },
    {
      phase: 'Stage 03 — Company-Wide Control',
      title: 'SaaS Access Governance',
      headline: 'See every software tool your employees use—and eliminate unused licenses and risky access.',
      description:
        'Monitor who has access to every company subscription, enforce manager approval workflows for sensitive tools, and reclaim unused software seats automatically across the entire business.'
    }
  ];

  // Calculated Savings Metrics
  const hoursSaved = annualTransitions * 11;
  const licensesRecoveredValue = annualTransitions * 680;
  const hardwareSavedValue = Math.round(annualTransitions * 0.14) * 1650;

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-[#111827] switchboard-bg relative">

      {/* SECTION 1: HR + IT SYNC NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#111827]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#4F46E5] text-white flex items-center justify-center rounded-xl shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#111827] block leading-none">
                Reilea<span className="text-[#4F46E5]">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#111827]/50">
                HR &amp; IT Lifecycle Autopilot
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-[#111827]/70">
            <a href="#dual-pipelines" className="hover:text-[#4F46E5] transition-colors">
              Onboarding &amp; Offboarding
            </a>
            <a href="#departure-lab" className="hover:text-[#4F46E5] transition-colors">
              1-Click Exit Lab
            </a>
            <a href="#roi-calculator" className="hover:text-[#4F46E5] transition-colors">
              License &amp; Laptop ROI
            </a>
            <a href="#platform-vision" className="hover:text-[#4F46E5] transition-colors">
              Platform Roadmap
            </a>
          </nav>

          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="#early-access"
              className="px-6 py-3 bg-[#111827] hover:bg-[#4F46E5] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl border border-[#111827]/15 text-[#111827]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#111827]/15 px-6 py-6 space-y-4">
            <a href="#dual-pipelines" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#111827]">
              Onboarding &amp; Offboarding Flows
            </a>
            <a href="#departure-lab" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#111827]">
              1-Click Offboarding Simulator
            </a>
            <a href="#roi-calculator" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#111827]">
              Laptop &amp; License Recovery Calculator
            </a>
            <a href="#platform-vision" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#111827]">
              Enterprise Expansion Vision
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#4F46E5] text-white text-xs font-bold uppercase tracking-widest rounded-xl"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      {/* SECTION 2: DUAL-MODE SWITCHBOARD HERO (ONBOARDING VS. OFFBOARDING) */}
      <section className="pt-14 pb-24 px-6 border-b border-[#111827]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left 6 Columns: Plain-English Value Proposition & Early Access Form */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5] text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles className="h-3.5 w-3.5" />
              <span>HR + IT Connected in One Automated System</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111827] leading-[1.05] mb-7">
              Every new hire ready on Day 1. <span className="text-[#4F46E5]">Every departure wrapped up in seconds.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#111827]/70 leading-relaxed mb-10">
              Stop running employee hires and departures through endless email chains and messy checklists. Reilea connects HR and IT to set up accounts, laptops, permissions, and training before a new employee starts—and shuts off access, collects hardware, transfers files, and reclaims unused software licenses the moment someone leaves.
            </p>

            {/* Hero Private Testing Form */}
            <div className="max-w-xl">
              {!submittedHero ? (
                <form
                  onSubmit={handleHeroSubmit}
                  className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-2xl border border-[#111827]/15 shadow-xl"
                >
                  <input
                    type="email"
                    required
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    placeholder="Enter your work email (HR or IT)..."
                    className="w-full px-4 py-3.5 text-[#111827] placeholder-[#111827]/40 focus:outline-none text-base font-medium"
                  />
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold uppercase tracking-widest text-xs rounded-xl whitespace-nowrap transition-colors flex items-center justify-center cursor-pointer"
                  >
                    Request Early Access <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="p-6 bg-white rounded-2xl border-2 border-[#10B981] shadow-lg flex items-start space-x-4">
                  <CheckCircle2 className="h-7 w-7 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-[#111827] text-sm uppercase tracking-wider">
                      Private Testing Spot Reserved
                    </h4>
                    <p className="text-sm text-[#111827]/75 mt-1">
                      Your HR &amp; IT workspace preview is reserved. Our onboarding specialists will reach out shortly.
                    </p>
                  </div>
                </div>
              )}
              <p className="text-xs text-[#111827]/50 mt-3.5 font-medium">
                Built for People Operations, HR Directors, and IT Leaders. Connects to your existing HR and software tools in minutes.
              </p>
            </div>
          </div>

          {/* Right 6 Columns: Interactive Live Lifecycle Switchboard */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#111827]/15 shadow-2xl overflow-hidden">
              {/* Interactive Toggle Header */}
              <div className="bg-[#111827] text-white p-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                  Live Employee Switchboard
                </span>
                <div className="inline-flex p-1 bg-white/10 rounded-xl">
                  <button
                    onClick={() => setHeroTrack('onboarding')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      heroTrack === 'onboarding'
                        ? 'bg-[#10B981] text-white shadow'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    New Hire Onboarding
                  </button>
                  <button
                    onClick={() => setHeroTrack('offboarding')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      heroTrack === 'offboarding'
                        ? 'bg-[#DC2626] text-white shadow'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Departure Offboarding
                  </button>
                </div>
              </div>

              {/* Switchboard Body */}
              {heroTrack === 'onboarding' ? (
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#111827]/10">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block">
                        Active Onboarding Workflow
                      </span>
                      <h3 className="text-xl font-black text-[#111827]">
                        Maya Patel — Senior Product Designer
                      </h3>
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#059669] text-xs font-black uppercase">
                      100% Day-1 Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {onboardingSteps.map((st, idx) => {
                      const IconComp = st.icon;
                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#111827]/10 flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <IconComp className="h-5 w-5 text-[#4F46E5]" />
                            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#111827]/45 block">
                              Step {st.num}
                            </span>
                            <span className="font-black text-sm text-[#111827]">{st.title}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#111827]/10">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block">
                        Active Offboarding Workflow
                      </span>
                      <h3 className="text-xl font-black text-[#111827]">
                        Jordan Vance — Regional Account Lead
                      </h3>
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-rose-100 text-[#DC2626] text-xs font-black uppercase">
                      Complete Audit Sealed
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {offboardingSteps.map((st, idx) => {
                      const IconComp = st.icon;
                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200/80 flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <IconComp className="h-5 w-5 text-[#DC2626]" />
                            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#111827]/45 block">
                              Step {st.num}
                            </span>
                            <span className="font-black text-sm text-[#111827]">{st.title}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: INTERACTIVE DUAL-TRACK 6-STEP ONBOARDING & 6-STEP OFFBOARDING EXPLORER */}
      <section id="dual-pipelines" className="py-24 px-6 bg-white border-b border-[#111827]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Complete Employee Journey Automation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight mb-4">
              Two flawless workflows. Zero manual handoffs between HR and IT.
            </h2>
            <p className="text-lg text-[#111827]/70">
              Click any step across both tracks below to inspect how Reilea replaces scattered tickets and spreadsheets with automatic execution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Track A: 6-Step Onboarding */}
            <div className="rounded-3xl bg-[#F4F6F9] border border-[#111827]/12 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-[#059669] text-xs font-black uppercase tracking-wider">
                  Track 01 • New Hire Onboarding
                </span>
                <span className="text-xs font-bold text-[#111827]/50">6 Automated Stages</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
                {onboardingSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedOnboardingIdx(idx)}
                    className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedOnboardingIdx === idx
                        ? 'bg-[#111827] text-white border-[#111827] shadow-md'
                        : 'bg-white text-[#111827] border-[#111827]/10 hover:border-[#10B981]'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#10B981] block">
                      {step.num}
                    </span>
                    <span className="font-bold text-xs block mt-0.5">{step.title}</span>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#111827]/10 shadow-sm">
                <span className="text-xs font-black uppercase tracking-widest text-[#10B981] block mb-1">
                  {onboardingSteps[selectedOnboardingIdx].badge}
                </span>
                <h3 className="text-xl font-black text-[#111827] mb-2">
                  {onboardingSteps[selectedOnboardingIdx].headline}
                </h3>
                <p className="text-sm text-[#111827]/75 leading-relaxed">
                  {onboardingSteps[selectedOnboardingIdx].detail}
                </p>
              </div>
            </div>

            {/* Track B: 6-Step Offboarding */}
            <div className="rounded-3xl bg-[#F4F6F9] border border-[#111827]/12 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full bg-rose-100 text-[#DC2626] text-xs font-black uppercase tracking-wider">
                  Track 02 • Employee Offboarding
                </span>
                <span className="text-xs font-bold text-[#111827]/50">6 Automated Stages</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
                {offboardingSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedOffboardingIdx(idx)}
                    className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedOffboardingIdx === idx
                        ? 'bg-[#111827] text-white border-[#111827] shadow-md'
                        : 'bg-white text-[#111827] border-[#111827]/10 hover:border-[#DC2626]'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#DC2626] block">
                      {step.num}
                    </span>
                    <span className="font-bold text-xs block mt-0.5">{step.title}</span>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#111827]/10 shadow-sm">
                <span className="text-xs font-black uppercase tracking-widest text-[#DC2626] block mb-1">
                  {offboardingSteps[selectedOffboardingIdx].badge}
                </span>
                <h3 className="text-xl font-black text-[#111827] mb-2">
                  {offboardingSteps[selectedOffboardingIdx].headline}
                </h3>
                <p className="text-sm text-[#111827]/75 leading-relaxed">
                  {offboardingSteps[selectedOffboardingIdx].detail}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE ONE-CLICK OFFBOARDING & LICENSE RECOVERY LAB */}
      <section id="departure-lab" className="py-24 px-6 border-b border-[#111827]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Departure Command Simulator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight mb-4">
              Never leave an ex-employee logged in—or keep paying for their software.
            </h2>
            <p className="text-lg text-[#111827]/70 max-w-2xl mx-auto">
              Test how Reilea executes a complete employee departure in one click—shutting off 14 apps, scheduling laptop return, transferring files to their manager, and sealing the audit log.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#111827] shadow-2xl overflow-hidden">
            <div className="bg-[#111827] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-300 block">
                  Scheduled Departure Packet
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  Jordan Vance • Senior Sales Manager (Last Day: Today, 5:00 PM)
                </h3>
              </div>
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                  departureRunState === 'sealed'
                    ? 'bg-[#10B981] text-white'
                    : 'bg-amber-500 text-white'
                }`}
              >
                {departureRunState === 'sealed' ? 'Offboarding 100% Complete' : 'Ready to Execute'}
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#111827]/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block mb-1">
                    Active App Logins
                  </span>
                  <p className="font-black text-base text-[#111827]">14 Connected Apps</p>
                  <p className="text-xs text-[#111827]/65 mt-0.5">Email, CRM, Chat, Cloud Drive</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#111827]/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block mb-1">
                    Company Equipment
                  </span>
                  <p className="font-black text-base text-[#111827]">MacBook Pro + Monitor</p>
                  <p className="text-xs text-[#111827]/65 mt-0.5">Serial #RL-88412-MBP</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#111827]/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block mb-1">
                    Work Documents
                  </span>
                  <p className="font-black text-base text-[#111827]">428 Client Files</p>
                  <p className="text-xs text-[#111827]/65 mt-0.5">Owner → VP of Sales</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F6F9] border border-[#111827]/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]/50 block mb-1">
                    Paid Software Seats
                  </span>
                  <p className="font-black text-base text-[#4F46E5]">$2,160 / yr Value</p>
                  <p className="text-xs text-[#111827]/65 mt-0.5">6 Paid Licenses Assigned</p>
                </div>
              </div>

              {departureRunState === 'idle' && (
                <div className="text-center py-3">
                  <button
                    onClick={executeOneClickOffboarding}
                    className="px-8 py-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors inline-flex items-center cursor-pointer shadow-lg"
                  >
                    Run One-Click Offboarding &amp; License Recovery <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              )}

              {departureRunState === 'running' && (
                <div className="py-6 text-center">
                  <div className="max-w-md mx-auto h-2 bg-[#111827]/10 rounded-full overflow-hidden mb-4">
                    <div className="w-1/2 h-full bg-[#4F46E5] animate-lifecycle-sweep"></div>
                  </div>
                  <p className="text-sm font-black uppercase tracking-wider text-[#111827]">
                    Revoking 14 Logins, Scheduling Laptop Return, Transferring 428 Files &amp; Reclaiming Seats...
                  </p>
                </div>
              )}

              {departureRunState === 'sealed' && (
                <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-[#10B981]">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-emerald-200">
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="h-6 w-6 text-[#10B981]" />
                      <h4 className="font-black text-base text-emerald-950">
                        All 6 Offboarding Stages Executed &amp; Audit Log Sealed
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#10B981] text-white text-xs font-black">
                      $2,160/yr Software Spend Reclaimed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-emerald-950 font-medium mb-4">
                    <div>✓ All 14 application logins shut off simultaneously</div>
                    <div>✓ Prepaid courier return box shipped for MacBook Pro</div>
                    <div>✓ 428 client documents transferred to VP of Sales</div>
                    <div>✓ 6 paid software seats returned to available pool</div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => setDepartureRunState('idle')}
                      className="text-xs font-black uppercase tracking-widest text-[#111827] hover:text-[#4F46E5] inline-flex items-center cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Reset Simulation
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE HR & IT TIME, LAPTOP & LICENSE RECOVERY CALCULATOR */}
      <section id="roi-calculator" className="py-24 px-6 bg-white border-b border-[#111827]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive HR &amp; IT Impact Estimator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight mb-4">
              Calculate how much time, hardware, and software spend you reclaim.
            </h2>
            <p className="text-lg text-[#111827]/70 max-w-2xl mx-auto">
              Adjust your company’s combined annual hires and departures below to estimate the hours and dollars Reilea saves your HR and IT teams every year.
            </p>
          </div>

          <div className="bg-[#F4F6F9] rounded-3xl border border-[#111827]/15 p-8 sm:p-10 shadow-lg">
            <div className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#111827]/60">
                  Annual Employee Hires + Departures
                </span>
                <span className="text-4xl font-black text-[#4F46E5]">
                  {annualTransitions} Transitions / Year
                </span>
              </div>

              <input
                type="range"
                min="20"
                max="600"
                step="10"
                value={annualTransitions}
                onChange={(e) => setAnnualTransitions(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4F46E5]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#111827]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111827]/50 block mb-2">
                  HR &amp; IT Hours Saved
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#111827]">
                  {hoursSaved.toLocaleString()} hrs
                </span>
                <span className="text-xs text-[#10B981] font-bold block mt-1">
                  Zero manual checklists or ticket chasing
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#111827]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111827]/50 block mb-2">
                  Unused Software Reclaimed
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#4F46E5]">
                  ${licensesRecoveredValue.toLocaleString()}
                </span>
                <span className="text-xs text-[#111827]/65 font-semibold block mt-1">
                  Paid seats recovered the day staff depart
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#111827]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111827]/50 block mb-2">
                  Unreturned Laptops Prevented
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#10B981]">
                  ${hardwareSavedValue.toLocaleString()}
                </span>
                <span className="text-xs text-[#111827]/65 font-semibold block mt-1">
                  Automated shipping kits &amp; serial tracking
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OVER-EXAGGERATED 10-PILLAR PLATFORM CAPABILITIES */}
      <section className="py-24 px-6 border-b border-[#111827]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Total People &amp; Workplace Command
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight mb-4">
              Every account, laptop, permission, and license mastered automatically.
            </h2>
            <p className="text-lg text-[#111827]/70">
              Reilea replaces messy shared spreadsheets and repetitive IT requests with ten powerful, connected workflows built for effortless daily control.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <div className="lifecycle-card p-8 rounded-3xl">
              <UserPlus className="h-8 w-8 text-[#4F46E5] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Zero-Wait Employee Onboarding</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Delivers every email account, chat profile, software permission, and welcome training course before your new hire’s first coffee on Day 1.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <ClipboardCheck className="h-8 w-8 text-[#10B981] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Self-Running Checklists</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Replaces static to-do lists with live checklists that actually complete tasks automatically across HR, IT, Facilities, and department managers.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <CheckCircle2 className="h-8 w-8 text-[#111827] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">One-Click Approval Workflows</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Routes special software requests and equipment upgrades to the exact right manager or IT lead without clogging up email inboxes.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <KeyRound className="h-8 w-8 text-[#4F46E5] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Smart Access Checklists</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Matches every job title to its exact approved app bundle—preventing employees from getting too little access to work or too much access to sensitive data.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <Laptop className="h-8 w-8 text-[#10B981] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">End-to-End Equipment Tracking</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Tracks every company laptop, monitor, and phone from warehouse shelf to employee desk and back again—so expensive hardware never disappears.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <RefreshCw className="h-8 w-8 text-[#111827] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Automatic SaaS License Management</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Reclaims unused software seats the second an employee leaves or changes roles—saving thousands of dollars in wasted monthly subscriptions.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <ShieldAlert className="h-8 w-8 text-[#DC2626] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Instant One-Click Offboarding</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Shuts down every company login simultaneously, triggers laptop return kits, and transfers work files to managers with zero loose ends.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <History className="h-8 w-8 text-[#4F46E5] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Tamper-Proof Audit Logs</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Records who approved every permission, when every account was closed, and when every device returned—giving auditors instant proof in one click.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl">
              <Link2 className="h-8 w-8 text-[#10B981] mb-5" />
              <h3 className="text-xl font-black text-[#111827] mb-2">Seamless HR &amp; IT Integrations</h3>
              <p className="text-sm text-[#111827]/75 leading-relaxed">
                Connects directly to your existing HR payroll directory, company email, messaging tools, and business apps—keeping both teams synced in real time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE 3-STAGE ENTERPRISE PLATFORM EXPANSION */}
      <section id="platform-vision" className="py-24 px-6 bg-white border-b border-[#111827]/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Built to Grow With Your Organization
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight mb-4">
              Start with employee lifecycle automation. Master every device and software license.
            </h2>
            <p className="text-lg text-[#111827]/70">
              Explore how Reilea unifies employee onboarding and offboarding with full IT asset management and company-wide software access governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {expansionRoadmap.map((stage, idx) => (
              <button
                key={idx}
                onClick={() => setExpansionPhase(idx)}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  expansionPhase === idx
                    ? 'bg-[#111827] text-white border-[#111827] shadow-lg'
                    : 'bg-[#F4F6F9] text-[#111827] border-[#111827]/12 hover:border-[#4F46E5]'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400 block mb-1">
                  {stage.phase}
                </span>
                <span className="font-black text-lg block">{stage.title}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#111827] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] block mb-3">
              {expansionRoadmap[expansionPhase].phase}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black mb-4 max-w-3xl">
              {expansionRoadmap[expansionPhase].headline}
            </h3>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">
              {expansionRoadmap[expansionPhase].description}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: MANUAL HR & IT RELAY VS. REILEA AUTOPILOT TABLE */}
      <section className="py-24 px-6 border-b border-[#111827]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              End the HR &amp; IT Ticket Ping-Pong
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight">
              Manual checklists vs. Reilea lifecycle automation.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-[#111827] shadow-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#111827] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Workplace Moment</th>
                  <th className="p-5 font-bold text-rose-300">Emails, Spreadsheets &amp; Tickets</th>
                  <th className="p-5 font-bold text-emerald-300">With Reilea</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111827]/10 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#111827]">New Hire Day 1</td>
                  <td className="p-5 text-[#111827]/65">Waiting days for email, laptop, and app logins</td>
                  <td className="p-5 font-bold text-[#059669]">100% accounts, laptop &amp; training ready at 9:00 AM</td>
                </tr>
                <tr className="bg-[#F4F6F9]">
                  <td className="p-5 font-black text-[#111827]">Employee Departure</td>
                  <td className="p-5 text-[#111827]/65">Forgotten logins left open for weeks after exit</td>
                  <td className="p-5 font-bold text-[#059669]">Every app shut off simultaneously in one click</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#111827]">Company Laptops</td>
                  <td className="p-5 text-[#111827]/65">Lost track of who has which device or charger</td>
                  <td className="p-5 font-bold text-[#059669]">Automatic return shipping kits &amp; serial tracking</td>
                </tr>
                <tr className="bg-[#F4F6F9]">
                  <td className="p-5 font-black text-[#111827]">Software Licenses</td>
                  <td className="p-5 text-[#111827]/65">Paying monthly for former employees’ unused seats</td>
                  <td className="p-5 font-bold text-[#059669]">Paid seats reclaimed automatically on exit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 9: IMPACT METRICS & BUILT FOR HR + IT LEADERS */}
      <section className="py-24 px-6 bg-white border-b border-[#111827]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
            <div className="p-8 rounded-3xl bg-[#111827] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-2">
                Day-1 Readiness Rate
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">100%</p>
              <p className="text-xs text-white/65">New hires start with every account, laptop, and app ready</p>
            </div>

            <div className="p-8 rounded-3xl bg-[#111827] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">
                Offboarding Execution
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">4 Sec</p>
              <p className="text-xs text-white/65">Access removed, files transferred, and licenses reclaimed</p>
            </div>

            <div className="p-8 rounded-3xl bg-[#111827] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-2">
                HR &amp; IT Busywork Cut
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">91%</p>
              <p className="text-xs text-white/65">No more manual ticket routing or spreadsheet tracking</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#4F46E5] text-xs font-bold uppercase tracking-widest block mb-3">
              Engineered for HR &amp; IT Alignment
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight">
              Built for the teams who power your people and workplace.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lifecycle-card p-8 rounded-3xl bg-[#F4F6F9]">
              <Users className="h-8 w-8 text-[#4F46E5] mb-5" />
              <h3 className="text-lg font-black text-[#111827] mb-2">HR &amp; People Leaders</h3>
              <p className="text-sm text-[#111827]/70 leading-relaxed">
                Deliver a smooth, welcoming Day-1 experience for every new hire and handle departures cleanly without chasing IT.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl bg-[#F4F6F9]">
              <Laptop className="h-8 w-8 text-[#10B981] mb-5" />
              <h3 className="text-lg font-black text-[#111827] mb-2">IT Directors &amp; Admins</h3>
              <p className="text-sm text-[#111827]/70 leading-relaxed">
                Eliminate repetitive account creation tickets, recover company laptops automatically, and keep full audit logs.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl bg-[#F4F6F9]">
              <ShieldCheck className="h-8 w-8 text-[#111827] mb-5" />
              <h3 className="text-lg font-black text-[#111827] mb-2">Security &amp; Compliance</h3>
              <p className="text-sm text-[#111827]/70 leading-relaxed">
                Guarantee that departing employees lose system access immediately with timestamped proof for every audit.
              </p>
            </div>

            <div className="lifecycle-card p-8 rounded-3xl bg-[#F4F6F9]">
              <Briefcase className="h-8 w-8 text-[#4F46E5] mb-5" />
              <h3 className="text-lg font-black text-[#111827] mb-2">Finance &amp; Operations</h3>
              <p className="text-sm text-[#111827]/70 leading-relaxed">
                Stop paying for unused software seats and lost laptops by reclaiming every asset the day an employee exits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING CTA & FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#4F46E5] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111827] text-indigo-300 text-xs font-bold uppercase tracking-widest mb-8">
            <Clock className="h-4 w-4" />
            <span>Private Early Access Cohort</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Put employee onboarding and offboarding on autopilot.
          </h2>

          <p className="text-lg text-indigo-100 mb-12 max-w-xl mx-auto">
            Join HR and IT leaders in our private testing program. Get new hires ready before Day 1 and wrap up departures with zero loose ends.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-2xl bg-white text-[#111827] placeholder-[#111827]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-[#111827]"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#111827] hover:bg-black text-white font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Request Private Early Access <ArrowRight className="ml-2 h-5 w-5 text-[#10B981]" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-3xl bg-[#111827] text-center border border-white/20 shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#10B981] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2 text-white">
                  Private Testing Spot Reserved
                </h4>
                <p className="text-sm text-white/80">
                  Your HR &amp; IT workspace preview is reserved. Our onboarding specialists will reach out shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#F4F6F9] border-t border-[#111827]/10 text-xs text-[#111827]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <Layers className="h-4 w-4 text-[#4F46E5]" />
            <span className="font-black uppercase tracking-widest text-[#111827]">Reilea</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Reilea Inc. Employee Lifecycle Automation, IT Asset Tracking &amp; SaaS Access Governance.
          </p>
        </div>
      </footer>

    </div>
  );
}