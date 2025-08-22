<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useJournalStore } from '~/stores/journal'

const journalStore = useJournalStore()
const journalText = ref("")

function addEntry() {
    journalStore.addEntry(journalText.value)
    journalText.value = ""
}

function deleteEntry(index: number) {
    journalStore.deleteEntry(index)
}

onMounted(() => {
    journalStore.loadEntries()
})
</script>

<template>
    <div>
        <div class="nav-bar">
            <NuxtLink to="/" class="back-home" title="Back to Home">
                <span class="arrow">&#8592;</span> Home
            </NuxtLink>
        </div>
        <h2>My Journal</h2>
        <form @submit.prevent="addEntry">
            <textarea v-model="journalText" placeholder="Write your thoughts..." rows="4" />
            <button type="submit">Add Entry</button>
        </form>
        <ul id="list">
            <li v-for="(entry, i) in journalStore.entries" :key="i">
                <span>{{ entry }}</span>
                <button class="delete-btn" @click="deleteEntry(i)">Delete</button>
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
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    margin: 2rem auto 1rem auto;
    max-width: 400px;
}

textarea {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #bbb;
    border-radius: 4px;
    font-size: 1rem;
    resize: vertical;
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
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.delete-btn {
    margin-left: 1rem;
    background: #8d0994;
    color: #fff;
    border-radius: 4px;
    padding: 0.3rem 0.7rem;
    font-size: 0.9rem;
    cursor: pointer;
    border: none;
    transition: background 0.2s;
}

.delete-btn:hover {
    background: #e69eee;
}
</style>
