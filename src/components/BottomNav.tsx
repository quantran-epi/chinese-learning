import { NavLink } from 'react-router-dom'

export const navItems = [
  { to: '/', label: 'Học', icon: '◇' },
  { to: '/certificates', label: 'Chứng chỉ', icon: '◈' },
  { to: '/review', label: 'Ôn', icon: '↻' },
  { to: '/write', label: 'Viết', icon: '✎' },
  { to: '/listen', label: 'Nghe', icon: '♪' },
  { to: '/speak', label: 'Nói', icon: '◉' },
  { to: '/read', label: 'Đọc', icon: '▤' },
  { to: '/dictionary', label: 'Tra từ', icon: '⌕' },
  { to: '/progress', label: 'Tiến độ', icon: '▥' },
  { to: '/exam', label: 'Thi thử', icon: '✓' },
  { to: '/profile', label: 'Tôi', icon: '☺' }
]

const primary = navItems.filter((i) => ['/', '/certificates', '/review', '/write', '/profile'].includes(i.to))

export function BottomNav() {
  return (
    <nav className="nav" aria-label="Điều hướng chính">
      {primary.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
          <span aria-hidden="true">{item.icon}</span><br />{item.label}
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
          <span aria-hidden="true">{item.icon}</span>{item.label}
        </NavLink>
      ))}
    </nav>
  )
}
