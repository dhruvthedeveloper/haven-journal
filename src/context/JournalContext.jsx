import { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const JournalContext = createContext();

const INITIAL_SESSION = {
  mood: null,
  intensity: 3,
  context: null,
  framework: null,
  prompt: null,
};

export function JournalProvider({ children }) {
  const [session, setSession] = useState(INITIAL_SESSION);
  const [entries, setEntries] = useLocalStorage('haven_journal_entries', []);

  const setMood = useCallback((mood) => {
    setSession(s => ({ ...s, mood }));
  }, []);

  const setIntensity = useCallback((intensity) => {
    setSession(s => ({ ...s, intensity }));
  }, []);

  const setContextValue = useCallback((context) => {
    setSession(s => ({ ...s, context }));
  }, []);

  const setFramework = useCallback((framework) => {
    setSession(s => ({ ...s, framework }));
  }, []);

  const setPrompt = useCallback((prompt) => {
    setSession(s => ({ ...s, prompt }));
  }, []);

  const resetSession = useCallback(() => {
    setSession(INITIAL_SESSION);
  }, []);

  const saveEntry = useCallback((entry) => {
    setEntries(prev => [entry, ...prev]);
  }, [setEntries]);

  const deleteEntry = useCallback((id) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  }, [setEntries]);

  return (
    <JournalContext.Provider value={{
      session,
      entries,
      setMood,
      setIntensity,
      setContext: setContextValue,
      setFramework,
      setPrompt,
      resetSession,
      saveEntry,
      deleteEntry,
    }}>
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error('useJournal must be used within JournalProvider');
  return ctx;
}
