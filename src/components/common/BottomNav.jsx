import { NavLink } from 'react-router-dom'
import { Compass, BookOpen, Sliders, Calendar, LayoutDashboard, Images } from 'lucide-react'

export default function BottomNav() {
  // Compact labels keep all six destinations available on narrow mobile screens.
  const tabs = [
    { path: '/', label: 'Home', icon: Compass },
    { path: '/learn', label: 'Courses', icon: BookOpen },
    { path: '/practice', label: 'Practice', icon: Sliders },
    { path: '/challenges', label: 'Challenges', icon: Calendar },
    { path: '/gallery', label: 'Gallery', icon: Images },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ]

  return (
    <nav
      aria-label="Primary navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#F2EBDD]/95 backdrop-blur-lg border-t border-[#DCD3C4] px-1.5 py-1 safe-area-bottom shadow-lg w-full"
    >
      <div className="grid grid-cols-6 gap-0.5 max-w-md mx-auto items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.path === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md transition-all relative min-h-[46px] focus-ring-ivory ${
                  isActive
                    ? 'text-[#242321]'
                    : 'text-[#6E675D] hover:text-[#242321]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 transition-transform shrink-0 ${isActive ? 'scale-110 text-[#C77B43]' : 'text-[#6E675D]'}`} />
                  <span className={`text-[10px] mt-0.5 font-sans tracking-tight text-center truncate w-full block ${isActive ? 'font-bold text-[#242321]' : 'text-[#6E675D]'}`}>
                    {tab.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-4 h-0.5 rounded-full bg-[#C77B43]"></span>
                  )}
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
