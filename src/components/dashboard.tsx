'use client'

import { useState, useCallback } from 'react'
import { Task, TaskStatus } from '@/types'
import { getTasks, createTask, updateTask, deleteTask } from '@/lib/actions'
import { Sidebar } from '@/components/sidebar'
import { Header } from '@/components/header'
import { StatsCards } from '@/components/stats-cards'
import { TasksChart } from '@/components/tasks-chart'
import { TaskList } from '@/components/task-list'
import { TaskForm } from '@/components/task-form'
import { DeleteDialog } from '@/components/delete-dialog'
import { Button } from '@/components/ui/button'
import { showToast } from '@/components/toast'
import { Plus } from 'lucide-react'
import { use } from 'react'

interface DashboardProps {
  tasksPromise: Promise<Task[]>
}

export function Dashboard({ tasksPromise }: DashboardProps) {
  const initialTasks = use(tasksPromise)
  const [tasks, setTasks] = useState(initialTasks)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deletingTask, setDeletingTask] = useState<Task | null>(null)

  const refreshTasks = useCallback(async () => {
    const updated = await getTasks()
    setTasks(updated)
  }, [])

  const handleSubmit = async (data: { title: string; status: TaskStatus; dueDate: string | null }) => {
    let result
    if (editingTask) {
      result = await updateTask({ id: editingTask.id, ...data })
    } else {
      result = await createTask(data)
    }

    if (result.success) {
      showToast(editingTask ? 'Task updated successfully' : 'Task created successfully', 'success')
      setShowForm(false)
      setEditingTask(null)
      await refreshTasks()
    } else {
      showToast(result.error || 'Failed to save task', 'error')
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deletingTask) return

    const result = await deleteTask(deletingTask.id)
    if (result.success) {
      showToast('Task deleted successfully', 'success')
      setDeletingTask(null)
      await refreshTasks()
    } else {
      showToast(result.error || 'Failed to delete task', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      
      <div className="pl-64">
        <Header />
        
        <main className="p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
              <p className="text-slate-500 mt-1">Manage your tasks and track progress</p>
            </div>
            <Button onClick={() => { setEditingTask(null); setShowForm(true) }}>
              <Plus className="w-4 h-4 mr-2" />
              New Task
            </Button>
          </div>

          {/* Stats Cards */}
          <StatsCards tasks={tasks} />

          {/* Chart */}
          <TasksChart tasks={tasks} />

          {/* Task List */}
          <TaskList 
            tasks={tasks} 
            onEdit={(task) => { setEditingTask(task); setShowForm(true) }}
            onDelete={setDeletingTask}
          />
        </main>
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false)
            setEditingTask(null)
          }}
        />
      )}

      {deletingTask && (
        <DeleteDialog
          task={deletingTask}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingTask(null)}
        />
      )}
    </div>
  )
}
