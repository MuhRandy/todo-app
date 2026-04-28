export type Priority = "high" | "medium" | "low";
export type Recurrence = "none" | "daily" | "weekly" | "monthly";
export type TaskStatus = "pending" | "completed";

export interface Category {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  priority: Priority;
  status: TaskStatus;
  deadline: string | null;
  scheduled_date: string | null;
  recurrence: Recurrence;
  parent_task_id: string | null;
  order_index: number;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  // joined fields
  category?: Category;
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  theme: "light" | "dark";
  created_at: string;
}
