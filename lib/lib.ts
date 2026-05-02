export type Category = "assignment" | "personal"

export interface Task {
  id: string
  title: string
  category: Category
  dueDate?: Date
  completed: boolean
  createdAt: Date
}
