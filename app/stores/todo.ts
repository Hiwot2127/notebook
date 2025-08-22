import { defineStore } from "pinia";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
};

export const useTodoStore = defineStore("todo", {
  state: () => ({
    tasks: [] as Task[],
  }),
  actions: {
    addTask(title: string) {
      this.tasks.push({
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: new Date(),
      });
      this.saveTasks();
    },
    deleteTask(id: string) {
      this.tasks = this.tasks.filter((t) => t.id !== id);
      this.saveTasks();
    },
    toggleTask(id: string) {
      const task = this.tasks.find((t) => t.id === id);
      if (task) task.completed = !task.completed;
      this.saveTasks();
    },
    saveTasks() {
      localStorage.setItem("TASKS", JSON.stringify(this.tasks));
    },
    loadTasks() {
      const taskjson = localStorage.getItem("TASKS");
      if (!taskjson) {
        this.tasks = [];
        return;
      }
      this.tasks = (JSON.parse(taskjson) as Partial<Task>[]).map((t) => ({
        ...t,
        createdAt: t.createdAt ? new Date(t.createdAt) : new Date(),
      })) as Task[];
    },
  },
});
