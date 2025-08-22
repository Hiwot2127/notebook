import { defineStore } from 'pinia'

export const useJournalStore = defineStore('journal', {
  state: () => ({
    entries: [] as string[]
  }),
  actions: {
    addEntry(text: string) {
      if (!text.trim()) return
      this.entries.push(text)
      this.saveEntries()
    },
    deleteEntry(index: number) {
      this.entries.splice(index, 1)
      this.saveEntries()
    },
    saveEntries() {
      localStorage.setItem('JOURNAL_ENTRIES', JSON.stringify(this.entries))
    },
    loadEntries() {
      const data = localStorage.getItem('JOURNAL_ENTRIES')
      this.entries = data ? JSON.parse(data) : []
    }
  }
})