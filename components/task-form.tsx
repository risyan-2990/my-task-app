"use client"

import { useState } from "react"
import { CalendarIcon, Plus } from "lucide-react"
import { format } from "date-fns"
import { ja } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import type { Category, Task } from "@/lib/types"

interface TaskFormProps {
  onAddTask: (task: Omit<Task, "id" | "createdAt">) => void
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<Category>("assignment")
  const [dueDate, setDueDate] = useState<Date | undefined>()
  const [calendarOpen, setCalendarOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onAddTask({
      title: title.trim(),
      category,
      dueDate,
      completed: false,
    })

    setTitle("")
    setDueDate(undefined)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-2">
          <label htmlFor="title" className="text-sm font-medium text-foreground">
            タスク名
          </label>
          <Input
            id="title"
            placeholder="タスクを入力..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-10"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            カテゴリ
          </label>
          <Select value={category} onValueChange={(val) => setCategory(val as Category)}>
            <SelectTrigger className="w-full sm:w-[160px] h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="assignment">課題</SelectItem>
              <SelectItem value="personal">やりたいこと</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            期限（任意）
          </label>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full sm:w-[180px] h-10 justify-start text-left font-normal",
                  !dueDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 size-4" />
                {dueDate ? format(dueDate, "yyyy/MM/dd", { locale: ja }) : "日付を選択"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={dueDate}
                onSelect={(date) => {
                  setDueDate(date)
                  setCalendarOpen(false)
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <Button type="submit" className="h-10 gap-2">
          <Plus className="size-4" />
          追加
        </Button>
      </div>
    </form>
  )
}
