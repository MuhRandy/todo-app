import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { type Task, type Priority, type Recurrence } from "../types";

export function useTasks(userId: string | undefined) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    loadTasks();
  }, [userId]);

  const loadTasks = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*, categories(*)")
      .eq("user_id", userId)
      .order("order_index", { ascending: true });

    if (error) {
      console.error("Error loading tasks:", error);
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  };

  const addTask = async (
    title: string,
    priority: Priority,
    categoryId: string | null,
    deadline: string | null,
    scheduledDate: string | null,
    recurrence: Recurrence,
  ) => {
    const { data, error } = await supabase
      .from("tasks")
      .insert({
        user_id: userId,
        title,
        priority,
        category_id: categoryId,
        deadline,
        scheduled_date: scheduledDate,
        recurrence,
        order_index: tasks.length,
      })
      .select("*, categories(*)")
      .single();

    if (error) throw error;
    setTasks([...tasks, data]);
    return data;
  };

  const toggleComplete = async (task: Task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    const completedAt =
      newStatus === "completed" ? new Date().toISOString() : null;

    const { error } = await supabase
      .from("tasks")
      .update({ status: newStatus, completed_at: completedAt })
      .eq("id", task.id);

    if (error) throw error;

    // Handle recurring task
    if (newStatus === "completed" && task.recurrence !== "none") {
      let newDeadline: string | null = null;
      let newScheduledDate: string | null = null;

      const addDays = (dateStr: string | null, days: number) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        date.setDate(date.getDate() + days);
        return date.toISOString();
      };

      const addMonths = (dateStr: string | null, months: number) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        date.setMonth(date.getMonth() + months);
        return date.toISOString();
      };

      if (task.recurrence === "daily") {
        newDeadline = addDays(task.deadline, 1);
        newScheduledDate = addDays(task.scheduled_date, 1);
      } else if (task.recurrence === "weekly") {
        newDeadline = addDays(task.deadline, 7);
        newScheduledDate = addDays(task.scheduled_date, 7);
      } else if (task.recurrence === "monthly") {
        newDeadline = addMonths(task.deadline, 1);
        newScheduledDate = addMonths(task.scheduled_date, 1);
      }

      const { data: newTask } = await supabase
        .from("tasks")
        .insert({
          user_id: userId,
          title: task.title,
          priority: task.priority,
          category_id: task.category_id,
          deadline: newDeadline,
          scheduled_date: newScheduledDate,
          recurrence: task.recurrence,
          order_index: tasks.length,
        })
        .select("*, categories(*)")
        .single();

      if (newTask) setTasks((prev) => [...prev, newTask]);
    }

    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? { ...t, status: newStatus, completed_at: completedAt }
          : t,
      ),
    );
  };

  const deleteTask = async (id: string) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) throw error;
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const updateTaskOrder = async (orderedIds: string[]) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await supabase
        .from("tasks")
        .update({ order_index: i })
        .eq("id", orderedIds[i]);
    }
    setTasks((prev) =>
      [...prev].sort(
        (a, b) => orderedIds.indexOf(a.id) - orderedIds.indexOf(b.id),
      ),
    );
  };

  return {
    tasks,
    loading,
    addTask,
    toggleComplete,
    deleteTask,
    updateTaskOrder,
    reload: loadTasks,
  };
}
