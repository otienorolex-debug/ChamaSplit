import { NavLink } from 'react-router-dom'
import { Home, Users, PlusCircle, Briefcase, User } from 'lucide-react'

const items = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/connect', label: 'Connect', icon: Users },
  { to: '/post', label: 'Post', icon: PlusCircle },
  { to: '/opportunities', label: 'Jobs', icon: Briefcase },
  { to: '/me', label: 'Me', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 border-t border-gray-200 bg-white">
      <ul className="mx-auto flex max-w-md justify-around py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] ${
                  isActive ? 'font-semibold text-brand' : 'text-gray-500'
                }`
              }
            >
              <Icon size={22} aria-hidden="true" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}