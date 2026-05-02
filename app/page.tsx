import { TaskList } from "@/components/task-list"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-3xl items-center px-4">
          <h1 className="text-xl font-semibold text-foreground">
            Task Manager
          </h1>
        </div>
      </header>
      
      <main className="mx-auto max-w-3xl px-4 py-6">
        <TaskList />
      </main>
    </div>
  )
}
