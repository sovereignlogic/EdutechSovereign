'use client'

import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Settings,
  HelpCircle,
  ChevronRight,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/', current: true },
  { name: 'Tasks', icon: CheckSquare, href: '#', current: false },
  { name: 'Projects', icon: FolderKanban, href: '#', current: false },
  { name: 'Settings', icon: Settings, href: '#', current: false },
]

export function Sidebar() {
  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-40">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">TASKFLOW</h1>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        <div className="mb-4">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Navigation
          </p>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                item.current
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn('w-5 h-5', item.current ? 'text-blue-600' : 'text-slate-400')} />
                {item.name}
              </div>
              <ChevronRight className={cn('w-4 h-4 opacity-0 transition-opacity', item.current && 'opacity-100 text-blue-600')} />
            </a>
          ))}
        </div>

        <div>
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Support
          </p>
          <a
            href="#"
            className="group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-slate-400" />
              Help Center
            </div>
          </a>
        </div>
      </nav>

      {/* Promo Card */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-semibold text-sm">Pro Version</span>
          </div>
          <p className="text-xs text-blue-100 mb-3">
            Unlock advanced features and analytics
          </p>
          <button className="w-full bg-white text-blue-600 text-xs font-semibold py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  )
}
