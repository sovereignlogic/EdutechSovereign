'use server'

import { prisma } from '@/lib/prisma'
import { Task, TaskStatus } from '@/types'
import { revalidatePath } from 'next/cache'

export interface CreateTaskInput {
  title: string
  status?: TaskStatus
  dueDate?: string | null
}

export interface UpdateTaskInput {
  id: number
  title?: string
  status?: TaskStatus
  dueDate?: string | null
}

function mapToTask(task: { id: number; title: string; status: string; dueDate: Date | null; createdAt: Date; updatedAt: Date }): Task {
  return {
    ...task,
    status: task.status as TaskStatus,
  }
}

export async function getTasks(): Promise<Task[]> {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return tasks.map(mapToTask)
  } catch (error) {
    console.error('Failed to fetch tasks:', error)
    return []
  }
}

export async function getTaskById(id: number): Promise<Task | null> {
  try {
    const task = await prisma.task.findUnique({
      where: { id },
    })
    return task ? mapToTask(task) : null
  } catch (error) {
    console.error('Failed to fetch task:', error)
    return null
  }
}

export async function createTask(input: CreateTaskInput): Promise<{ success: boolean; error?: string }> {
  try {
    if (!input.title.trim()) {
      return { success: false, error: 'Title is required' }
    }

    await prisma.task.create({
      data: {
        title: input.title.trim(),
        status: input.status || 'PENDING',
        dueDate: input.dueDate ? new Date(input.dueDate) : null,
      },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to create task:', error)
    return { success: false, error: 'Failed to create task' }
  }
}

export async function updateTask(input: UpdateTaskInput): Promise<{ success: boolean; error?: string }> {
  try {
    if (input.title !== undefined && !input.title.trim()) {
      return { success: false, error: 'Title is required' }
    }

    await prisma.task.update({
      where: { id: input.id },
      data: {
        title: input.title?.trim(),
        status: input.status,
        dueDate: input.dueDate === null ? null : input.dueDate ? new Date(input.dueDate) : undefined,
      },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to update task:', error)
    return { success: false, error: 'Failed to update task' }
  }
}

export async function deleteTask(id: number): Promise<{ success: boolean; error?: string }> {
  try {
    await prisma.task.delete({
      where: { id },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete task:', error)
    return { success: false, error: 'Failed to delete task' }
  }
}
