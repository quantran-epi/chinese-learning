import { NavLink, useLocation } from 'react-router-dom'
import { Icon, type IconName } from './Icons'

export const navItems: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Học', icon: 'home' },
  { to: '/certificates', label: 'Chứng chỉ', icon: 'certificate' },
  { to: '/review', label: 'Ôn', icon: 'review' },
  { to: '/write', label: 'Viết', icon: 'write' },
  { to: '/listen', label: 'Nghe', icon: 'listen' },
  { to: '/speak', label: 'Nói', icon: 'speak' },
  { to: '/journey', label: 'Hành trình', icon: 'journey' },
  { to: '/read', label: 'Đọc', icon: 'read' },
  { to: '/dictionary', label: 'Tra từ', icon: 'dictionary' },
  { to: '/progress', label: 'Tiến độ', icon: 'progress' },
  { to: '/exam', label: 'Thi thử', icon: 'exam' },
  { to: '/profile', label: 'Tôi', icon: 'profile' }
]

const primary = navItems.filter((i) => ['/', '/certificates', '/review', '/write', '/profile'].includes(i.to))

const learningRoutes = ['/journey', '/read', '/exam', '/lesson']

export function BottomNav() {
  const { pathname } = useLocation()
  return (
    <nav className="nav" aria-label="Điều hướng chính">
      {primary.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'}
          className={({ isActive }) => isActive || (item.to === '/' && learningRoutes.some((r) => pathname.startsWith(r))) ? 'active' : ''}>
          <Icon name={item.icon} size={21} aria-hidden="true" /><br />{item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function SideNav() {
  return (
    <nav className="side-nav" aria-label="Điều hướng chính">
      <div className="brand">Hành trình HSK</div>
      {navItems.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
          <Icon name={item.icon} size={19} aria-hidden="true" />{item.label}
        </NavLink>
      ))}
    </nav>
  )
}
