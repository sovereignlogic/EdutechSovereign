import { Task } from '@/types'
import { format } from 'date-fns'
import { Pencil, Trash2, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TaskListProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

const statusStyles = {
  PENDING: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    dot: 'bg-slate-500',
  },
  IN_PROGRESS: {
    bg: 'bg-blue-100',
    text: 'text-blue-700',
    dot: 'bg-blue-500',
  },
  COMPLETED: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    dot: 'bg-green-500',
  },
}

export function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">No tasks yet</h3>
        <p className="text-slate-500 mb-4">Create your first task to get started</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">All Tasks</h3>
            <p className="text-sm text-slate-500 mt-1">{tasks.length} tasks total</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="p-4 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className={`w-2 h-2 rounded-full ${statusStyles[task.status as keyof typeof statusStyles].dot}`} />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-medium text-slate-900 truncate">{task.title}</h4>
                    <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${statusStyles[task.status as keyof typeof statusStyles].bg} ${statusStyles[task.status as keyof typeof statusStyles].text}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    {task.dueDate ? (
                      <span>Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
                    ) : (
                      <span>No due date</span>
                    )}
                    <span>•</span>
                    <span>Created {format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onDelete(task)}>
                  <Trash2 className="w-4 h-4 text-red-600" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
