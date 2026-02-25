'use client'

import { Task } from '@/types'
import { Button } from '@/components/ui/button'

interface DeleteDialogProps {
  task: Task
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteDialog({ task, onConfirm, onCancel }: DeleteDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-2">Delete Task</h2>
          <p className="text-slate-600 mb-4">
            Are you sure you want to delete &quot;{task.title}&quot;? This action cannot be undone.
          </p>
        </div>
        <div className="flex gap-2 p-4 border-t bg-slate-50 rounded-b-lg">
          <Button variant="secondary" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm} className="flex-1">
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}
