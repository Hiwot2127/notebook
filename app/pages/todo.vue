<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useTodoStore } from '~/stores/todo'

const todoStore = useTodoStore()
const newTaskTitle = ref('')

function addTask() {
    if (!newTaskTitle.value.trim()) return
    todoStore.addTask(newTaskTitle.value)
    newTaskTitle.value = ''
}

function deleteTask(id: string) {
    todoStore.deleteTask(id)
}

function editTask(task: typeof todoStore.tasks[0]) {
    const newTitle = prompt('Edit task title:', task.title)
    if (newTitle && newTitle.trim() !== '') {
        task.title = newTitle
        todoStore.saveTasks()
    }
}

onMounted(() => {
    todoStore.loadTasks()
})

</script>

<template>
    <div>
        <div class="nav-bar">
            <NuxtLink to="/" class="back-home" title="Back to Home">
                <span class="arrow">&#8592;</span> Home
            </NuxtLink>
        </div>
        <h2>My Todo App</h2>
        <form @submit.prevent="addTask">
            <input v-model="newTaskTitle" type="text" placeholder="New task...">
            <button type="submit">Add</button>
        </form>
        <ul id="list">
            <li v-for="task in todoStore.tasks" :key="task.id" :class="{ completed: task.completed }">
                <label>
                   <input type="checkbox" :checked="task.completed" @change="todoStore.toggleTask(task.id)" />
                    <span>{{ task.title }}</span>
                </label>
                <button @click="editTask(task)">Edit</button>
                <button @click="deleteTask(task.id)">Delete</button>
            </li>
        </ul>
    </div>
</template>

<style scoped>
.nav-bar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-bottom: 1rem;
}

.back-home {
    display: flex;
    align-items: center;
    color: #8d0994;
    font-weight: bold;
    text-decoration: none;
    font-size: 1.1rem;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    transition: background 0.2s;
}

.back-home:hover {
    background: #f3e0f7;
}

.arrow {
    font-size: 1.3rem;
    margin-right: 0.5rem;
}

h2 {
    text-align: center;
    color: #600c63;
    margin-top: 2rem;
}

form {
    display: flex;
    justify-content: center;
    gap: 0.3rem;
    margin: 2rem auto 1rem auto;
    max-width: 400px;
}

input[type='text'],
input[placeholder] {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #bbb;
    border-radius: 4px;
    font-size: 1rem;
}

button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    background: #6d2d7c;
    color: #fff;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;
}

button:hover {
    background: #aa6aaf;
}

ul#list {
    list-style: none;
    padding: 0;
    max-width: 400px;
    margin: 1rem auto;
}

ul#list li {
    background: #faf1f9;
    margin-bottom: 0.75rem;
    padding: 0.75rem 1rem;
    border-radius: 6px;
    display: flex;
    align-items: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    gap: 0.5rem;
}

ul#list label {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
}

ul#list input[type='checkbox'] {
    accent-color: #75357b;
    width: 1.1em;
    height: 1.1em;
}

ul#list button {
    background: #ecd4eb;
    color: #333;
    font-size: 0.95rem;
    padding: 0.3rem 0.7rem;
    margin-left: 0.2rem;
}

ul#list button:hover {
    background: #d1a0e2;
}

.completed span {
    text-decoration: line-through;
    color: red;
}

ul#list li.completed label span {
    text-decoration: line-through !important;
    color: #913e88 !important;
}
</style>
