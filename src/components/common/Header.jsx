import { NavLink } from 'react-router-dom'
import { LogOut, User } from 'lucide-react'
import { useAuth } from '../../context/authContextValue'

export default function Header() {
  const { user, signOut, authError, isSupabaseConfigured } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/learn', label: 'Courses' },
    { path: '/practice', label: 'Practice' },
    { path: '/challenges', label: 'Challenges' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-[#F2EBDD]/95 backdrop-blur-md border-b border-[#DCD3C4] w-full">
      {/* Editorial Meta Bar (Hidden on Mobile) */}
      <div className="hidden sm:block border-b border-[#DCD3C4]/60 px-4 sm:px-8 py-1.5 text-[11px] text-[#6E675D]">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-mono">
          <div className="flex items-center space-x-3">
            <span className="font-semibold text-[#242321]">PHOTOGRAPHY ACADEMY</span>
            <span>&bull;</span>
            <span>LEARN AT YOUR OWN PACE</span>
            <span>&bull;</span>
            <span className="italic font-sans text-[#6E675D]">Practical lessons for better photographs.</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
            <span className="text-[#242321] font-sans font-medium">Practice tools available</span>
          </div>
        </div>
      </div>

      {/* Main Masthead Bar (Responsive at 375px, 390px, 430px, tablet, and desktop) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-1.5 sm:gap-3">
        {/* Brand / Masthead Lockup */}
        <NavLink 
          to="/" 
          className="flex items-center space-x-2 sm:space-x-2.5 group focus-ring-ivory rounded-lg p-1 -m-1 shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#E8E0D0] border border-[#DCD3C4] group-hover:border-[#C77B43] flex items-center justify-center transition-colors shadow-xs shrink-0">
            <span className="font-mono text-xs font-bold text-[#C77B43]">ƒ1.8</span>
          </div>
          <div className="flex flex-col shrink-0">
            <div className="flex items-center space-x-1.5">
              <span className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#242321] whitespace-nowrap">
                Photography Academy
              </span>
              <span className="hidden xl:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#E8E0D0] text-[#6E675D] border border-[#DCD3C4]">
                EST. '26
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-sans italic text-[#6E675D] tracking-tight whitespace-nowrap">
              Practical photography lessons.
            </span>
          </div>
        </NavLink>

        {/* Desktop / Tablet Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-0.5 lg:space-x-1 shrink-0">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-1.5 lg:px-3 py-1.5 rounded-md text-[11px] lg:text-xs font-sans tracking-wide whitespace-nowrap transition-all focus-ring-ivory ${
                  isActive
                    ? 'text-[#242321] bg-[#E8E0D0] border border-[#DCD3C4] font-semibold shadow-xs'
                    : 'text-[#6E675D] hover:text-[#242321] hover:bg-[#E8E0D0]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Dashboard and account access */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <NavLink
            to="/dashboard"
            aria-label="Open Dashboard"
            className={({ isActive }) =>
              `flex items-center justify-center lg:space-x-2 h-8 sm:h-auto px-2 lg:px-3 py-1 sm:py-1.5 rounded-md border transition-colors focus-ring-ivory shadow-xs whitespace-nowrap ${
                isActive
                  ? 'bg-[#DDD4C2] border-[#C77B43] text-[#242321]'
                  : 'bg-[#E8E0D0] hover:bg-[#DDD4C2] border-[#DCD3C4]'
              }`
            }
          >
            <div className="w-5 h-5 rounded-full bg-[#F2EBDD] border border-[#DCD3C4] flex items-center justify-center shrink-0">
              <User className="w-3 h-3 text-[#242321]" />
            </div>
            <span className="hidden lg:inline text-xs font-sans font-medium text-[#242321]">
              Dashboard
            </span>
          </NavLink>
          {user ? (
            <button
              type="button"
              onClick={handleSignOut}
              title={`Sign out${user.email ? ` (${user.email})` : ''}`}
              aria-label="Sign out"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-md border border-[#DCD3C4] bg-[#E8E0D0] hover:bg-[#DDD4C2] flex items-center justify-center focus-ring-ivory"
            >
              <LogOut className="w-4 h-4 text-[#242321]" />
            </button>
          ) : (
            <NavLink
              to="/auth"
              className="px-2 py-2 sm:px-3 sm:py-2 rounded-md border border-[#DCD3C4] bg-[#E8E0D0] hover:bg-[#DDD4C2] text-[10px] sm:text-xs font-sans font-medium text-[#242321] whitespace-nowrap focus-ring-ivory"
            >
              {isSupabaseConfigured ? 'Sign in' : 'Account'}
            </NavLink>
          )}
        </div>
      </div>
      {authError && (
        <p role="alert" className="max-w-7xl mx-auto px-4 sm:px-8 pb-2 text-[11px] text-[#991B1B]">
          {authError}
        </p>
      )}
    </header>
  )
}
