import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

const JournalContext = createContext();

const INITIAL_SESSION = {
  mood: null,
  intensity: 3,
  context: null,
  framework: null,
  prompt: null,
};

/**
 * Transform a flat Supabase row into the nested shape screens expect:
 * { id, createdAt, mood: { category, intensity, context }, framework, prompt: { ... }, entry, wordCount }
 */
function rowToEntry(row) {
  return {
    id: row.id,
    createdAt: row.created_at,
    mood: {
      category: row.mood_category,
      intensity: row.mood_intensity,
      context: row.mood_context,
    },
    framework: row.framework,
    prompt: {
      title: row.prompt_title,
      main: row.prompt_main,
      subPrompts: row.prompt_sub_prompts ?? [],
      whyThisWorks: row.prompt_why_this_works,
      frameworkName: row.prompt_framework_name,
    },
    entry: row.entry,
    wordCount: row.word_count,
  };
}

/**
 * Transform the nested UI entry shape into flat columns for Supabase insert.
 */
function entryToRow(entry, userId) {
  return {
    user_id: userId,
    created_at: entry.createdAt,
    mood_category: entry.mood.category,
    mood_intensity: entry.mood.intensity,
    mood_context: entry.mood.context,
    framework: entry.framework,
    prompt_title: entry.prompt.title,
    prompt_main: entry.prompt.main,
    prompt_sub_prompts: entry.prompt.subPrompts ?? [],
    prompt_why_this_works: entry.prompt.whyThisWorks ?? null,
    prompt_framework_name: entry.prompt.frameworkName ?? null,
    entry: entry.entry,
    word_count: entry.wordCount,
  };
}

export function JournalProvider({ children }) {
  const { user } = useAuth();
  const [session, setSession] = useState(INITIAL_SESSION);
  const [entries, setEntries] = useState([]);
  const [entriesLoading, setEntriesLoading] = useState(true);
  const [entriesError, setEntriesError] = useState(null);

  // Fetch entries whenever the user changes
  useEffect(() => {
    if (!user) {
      setEntries([]);
      setEntriesLoading(false);
      setEntriesError(null);
      return;
    }

    let cancelled = false;
    setEntriesLoading(true);
    setEntriesError(null);

    supabase
      .from('entries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setEntriesError(error.message);
          setEntriesLoading(false);
          return;
        }
        setEntries((data ?? []).map(rowToEntry));
        setEntriesLoading(false);
      });

    return () => { cancelled = true; };
  }, [user]);

  // --- Session setters (unchanged) ---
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

  // --- Data operations (now async, hitting Supabase) ---
  const saveEntry = useCallback(async (entry) => {
    if (!user) throw new Error('Not authenticated');

    const row = entryToRow(entry, user.id);
    const { data, error } = await supabase
      .from('entries')
      .insert(row)
      .select()
      .single();

    if (error) throw error;

    // Prepend the newly created entry (with server-generated id) to local state
    setEntries(prev => [rowToEntry(data), ...prev]);
    return rowToEntry(data);
  }, [user]);

  const deleteEntry = useCallback(async (id) => {
    const { error } = await supabase
      .from('entries')
      .delete()
      .eq('id', id);

    if (error) throw error;

    setEntries(prev => prev.filter(e => e.id !== id));
  }, []);

  return (
    <JournalContext.Provider value={{
      session,
      entries,
      entriesLoading,
      entriesError,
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
