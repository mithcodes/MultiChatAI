import { SidebarContent } from './SidebarContent'

export function Sidebar({ isOpen, ...props }) {
  return (
    <aside
      className={`hidden h-full shrink-0 overflow-hidden border-r border-white/5 transition-[width] duration-300 lg:block ${
        isOpen ? 'w-[278px]' : 'w-[60px]'
      }`}
      style={{
        background: 'linear-gradient(180deg, rgba(20, 20, 28, 1) 0%, rgba(15, 10, 25, 1) 100%)',
        borderRight: '1px solid rgba(167, 139, 250, 0.15)'
      }}
    >
      <SidebarContent isOpen={isOpen} {...props} />
    </aside>
  )
}
