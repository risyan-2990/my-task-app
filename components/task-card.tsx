"use client"

import { format } from "date-fns"
import { ja } from "date-fns/locale"
import { CalendarDays, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { Task } from "@/lib/types"

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date()

  return (
    <div
      className={cn(
        "group flex items-center gap-4 rounded-lg border bg-card p-4 transition-all hover:shadow-sm",
        task.completed && "opacity-60"
      )}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        aria-label={`${task.title}を完了にする`}
      />
      
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "font-medium text-foreground truncate",
            task.completed && "line-through text-muted-foreground"
          )}
        >
          {task.title}
        </p>
        
        {task.dueDate && (
          <div
            className={cn(
              "mt-1 flex items-center gap-1.5 text-sm",
              isOverdue ? "text-destructive" : "text-muted-foreground"
            )}
          >
            <CalendarDays className="size-3.5" />
            <span>{format(new Date(task.dueDate), "yyyy/MM/dd", { locale: ja })}</span>
            {isOverdue && <span className="font-medium">（期限切れ）</span>}
          </div>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => onDelete(task.id)}
        className="text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive transition-opacity"
        aria-label={`${task.title}を削除`}
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  )
}
