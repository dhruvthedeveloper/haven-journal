const STORAGE_KEY = 'haven_journal_entries';

export const storage = {
  getEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  addEntry(entry) {
    const entries = this.getEntries();
    entries.unshift(entry);
    this.saveEntries(entries);
    return entries;
  },

  deleteEntry(id) {
    const entries = this.getEntries().filter(e => e.id !== id);
    this.saveEntries(entries);
    return entries;
  },
};
