import { getTasks } from '@/lib/actions'
import { Dashboard } from '@/components/dashboard'
import { ToastContainer } from '@/components/toast'

export default function Home() {
  const tasksPromise = getTasks()

  return (
    <>
      <Dashboard tasksPromise={tasksPromise} />
      <ToastContainer />
    </>
  )
}
