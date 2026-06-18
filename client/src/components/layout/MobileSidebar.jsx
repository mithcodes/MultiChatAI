import { SidebarContent } from './SidebarContent'

export function MobileSidebar({ isOpen, onClose, ...props }) {
  return (
    <div className={`fixed inset-0 z-30 lg:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        className={`absolute left-0 top-0 h-full w-[278px] transition duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent onClose={onClose} isDesktop={false} {...props} />
      </aside>
    </div>
  )
}
