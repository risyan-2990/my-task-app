"use client"

import { useState } from "react"
import { ClipboardList } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TaskCard } from "@/components/task-card"
import { TaskForm } from "@/components/task-form"
import { Empty } from "@/components/ui/empty"
import type { Category, Task } from "@/lib/types"

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [activeTab, setActiveTab] = useState<Category | "all">("all")

  const addTask = (newTask: Omit<Task, "id" | "createdAt">) => {
    const task: Task = {
      ...newTask,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    setTasks((prev) => [task, ...prev])
  }

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "all") return true
    return task.category === activeTab
  })

  const activeTasks = filteredTasks.filter((t) => !t.completed)
  const completedTasks = filteredTasks.filter((t) => t.completed)

  const assignmentCount = tasks.filter((t) => t.category === "assignment" && !t.completed).length
  const personalCount = tasks.filter((t) => t.category === "personal" && !t.completed).length

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">新しいタスクを追加</h2>
        <TaskForm onAddTask={addTask} />
      </div>

      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as Category | "all")}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="all" className="gap-2">
            すべて
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
              {tasks.filter((t) => !t.completed).length}
            </span>
          </TabsTrigger>
          <TabsTrigger value="assignment" className="gap-2">
            課題
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
              {assignmentCount}
            </span>
          </TabsTrigger>
          <TabsTrigger value="personal" className="gap-2">
            やりたいこと
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
              {personalCount}
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          {filteredTasks.length === 0 ? (
            <Empty className="py-12">
              <ClipboardList className="size-10 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                {activeTab === "all"
                  ? "タスクがありません"
                  : activeTab === "assignment"
                    ? "課題がありません"
                    : "やりたいことがありません"}
              </p>
              <p className="text-sm text-muted-foreground">
                上のフォームから新しいタスクを追加しましょう
              </p>
            </Empty>
          ) : (
            <div className="space-y-6">
              {activeTasks.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    未完了 ({activeTasks.length})
                  </h3>
                  <div className="space-y-2">
                    {activeTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                      />
                    ))}
                  </div>
                </div>
              )}

              {completedTasks.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    完了済み ({completedTasks.length})
                  </h3>
                  <div className="space-y-2">
                    {completedTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
