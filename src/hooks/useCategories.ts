import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { type Category } from "../types";

export function useCategories(userId: string | undefined) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    loadCategories();
  }, [userId]);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("user_id", userId)
      .order("name");

    if (error) {
      console.error("Error loading categories:", error);
    } else {
      setCategories(data || []);
    }
    setLoading(false);
  };

  const addCategory = async (name: string, icon: string) => {
    const { data, error } = await supabase
      .from("categories")
      .insert({ user_id: userId, name, icon })
      .select()
      .single();

    if (error) throw error;
    setCategories([...categories, data]);
    return data;
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase.from("categories").delete().eq("id", id);

    if (error) throw error;
    setCategories(categories.filter((c) => c.id !== id));
  };

  return {
    categories,
    loading,
    addCategory,
    deleteCategory,
    reload: loadCategories,
  };
}
