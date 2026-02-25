import { Task } from '@/types'
import { TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface StatsCardsProps {
  tasks: Task[]
}

export function StatsCards({ tasks }: StatsCardsProps) {
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length
  const pending = tasks.filter((t) => t.status === 'PENDING').length

  const stats = [
    {
      name: 'Total Tasks',
      value: `${completed}/${total}`,
      subvalue: `${total} Tasks`,
      progress: total > 0 ? (completed / total) * 100 : 0,
      color: 'blue',
      progressColor: 'bg-blue-600',
      icon: TrendingUp,
    },
    {
      name: 'Completed',
      value: completed.toString(),
      subvalue: `${total > 0 ? Math.round((completed / total) * 100) : 0}% Completed`,
      progress: total > 0 ? (completed / total) * 100 : 0,
      color: 'green',
      progressColor: 'bg-green-600',
      icon: CheckCircle,
    },
    {
      name: 'In Progress',
      value: inProgress.toString(),
      subvalue: `${total > 0 ? Math.round((inProgress / total) * 100) : 0}% In Progress`,
      progress: total > 0 ? (inProgress / total) * 100 : 0,
      color: 'orange',
      progressColor: 'bg-orange-500',
      icon: Clock,
    },
    {
      name: 'Pending',
      value: pending.toString(),
      subvalue: `${total > 0 ? Math.round((pending / total) * 100) : 0}% Pending`,
      progress: total > 0 ? (pending / total) * 100 : 0,
      color: 'red',
      progressColor: 'bg-red-600',
      icon: AlertCircle,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat) => (
        <div key={stat.name} className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              stat.color === 'blue' ? 'bg-blue-50' :
              stat.color === 'green' ? 'bg-green-50' :
              stat.color === 'orange' ? 'bg-orange-50' : 'bg-red-50'
            }`}>
              <stat.icon className={`w-5 h-5 ${
                stat.color === 'blue' ? 'text-blue-600' :
                stat.color === 'green' ? 'text-green-600' :
                stat.color === 'orange' ? 'text-orange-600' : 'text-red-600'
              }`} />
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>

          <div className="mb-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.name}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">{stat.subvalue}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${stat.progressColor} rounded-full transition-all duration-500`}
                style={{ width: `${Math.min(stat.progress, 100)}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
