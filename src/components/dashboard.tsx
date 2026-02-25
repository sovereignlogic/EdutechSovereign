'use client'

import { useState, useCallback } from 'react'
import { Task, TaskStatus } from '@/types'
import { getTasks, createTask, updateTask, deleteTask } from '@/lib/actions'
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

  const handleCreate = () => {
    setEditingTask(null)
    setShowForm(true)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleDelete = (task: Task) => {
    setDeletingTask(task)
  }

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
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Project Tasks</h1>
          <Button onClick={handleCreate}>
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>

        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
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
