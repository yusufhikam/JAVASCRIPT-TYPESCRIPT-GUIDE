import { create } from "zustand";
import { persist } from "zustand/middleware";

interface GuideStore {
  // state
  activeSection: string;
  expandedExercises: string[];
  completedExercises: string[];
  sidebarOpen: boolean;

  // actions
  setActiveSection: (id: string) => void;
  toggleExercise: (id: string) => void;
  markCompleted: (id: string) => void;
  unmarkCompleted: (id: string) => void;
  setSidebarOpen: (open: boolean) => void;
}

const useGuideStore = create<GuideStore>()(
  persist(
    (set, get) => ({
      // initial state
      activeSection: "looping",
      expandedExercises: [],
      completedExercises: [],
      sidebarOpen: true,

      // actions
      setActiveSection: (id) => set({ activeSection: id }),
      toggleExercise: (id) => {
        const current = get().expandedExercises;
        const isExpanded = current.includes(id);

        set({
          expandedExercises: isExpanded
            ? current.filter((e) => e !== id)
            : [...current, id],
        });
      },

      markCompleted: (id) => {
        const current = get().completedExercises;
        if (!current.includes(id)) {
          set({ completedExercises: [...current, id] });
        }
      },
      unmarkCompleted: (id) => {
        set({
          completedExercises: get().completedExercises.filter((e) => e !== id),
        });
      },
      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },
    }),
    {
      name: "js-ts-guide-state",
      partialize: (state) => ({
        completedExercises: state.completedExercises,
        sidebarOpen: state.sidebarOpen,
      }),
    },
  ),
);

export default useGuideStore;
