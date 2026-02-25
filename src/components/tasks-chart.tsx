'use client'

import { Task } from '@/types'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'
import { format, subDays } from 'date-fns'

interface TasksChartProps {
  tasks: Task[]
}

export function TasksChart({ tasks }: TasksChartProps) {
  // Generate last 7 days data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const dateStr = format(date, 'yyyy-MM-dd')
    const dayTasks = tasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return format(taskDate, 'yyyy-MM-dd') === dateStr
    })
    const completedTasks = dayTasks.filter((t) => t.status === 'COMPLETED').length

    return {
      date: format(date, 'MMM dd'),
      tasks: dayTasks.length,
      completed: completedTasks,
    }
  })

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Tasks Overview</h3>
          <p className="text-sm text-slate-500 mt-1">Tasks created and completed over time</p>
        </div>
        <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
        </select>
      </div>

      <div className="h-72 min-h-0">
        <ResponsiveContainer width="100%" height="100%" minHeight={280}>
          <AreaChart data={last7Days}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Area
              type="monotone"
              dataKey="tasks"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorTasks)"
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="#22c55e"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCompleted)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
        <div>
          <p className="text-sm text-slate-500 mb-1">Total Created</p>
          <p className="text-lg font-semibold text-slate-900">
            {last7Days.reduce((acc, day) => acc + day.tasks, 0)}
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-500 mb-1">Total Completed</p>
          <p className="text-lg font-semibold text-slate-900">
            {last7Days.reduce((acc, day) => acc + day.completed, 0)}
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-500 mb-1">Completion Rate</p>
          <p className="text-lg font-semibold text-green-600">
            {last7Days.reduce((acc, day) => acc + day.tasks, 0) > 0
              ? Math.round(
                  (last7Days.reduce((acc, day) => acc + day.completed, 0) /
                    last7Days.reduce((acc, day) => acc + day.tasks, 0)) *
                    100
                )
              : 0}
            %
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-500 mb-1">Avg per Day</p>
          <p className="text-lg font-semibold text-slate-900">
            {Math.round(last7Days.reduce((acc, day) => acc + day.tasks, 0) / 7)}
          </p>
        </div>
      </div>
    </div>
  )
}
