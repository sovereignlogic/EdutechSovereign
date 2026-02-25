export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'

export interface Task {
  id: number
  title: string
  status: TaskStatus
  dueDate: Date | null
  createdAt: Date
  updatedAt: Date
}
