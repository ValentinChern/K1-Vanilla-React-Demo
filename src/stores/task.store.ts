import { create } from 'zustand'
import type { ID, TaskFilters } from '@/types'

export type TaskSortField = 'title' | 'status' | 'priority' | 'dueDate'
export type SortDirection = 'asc' | 'desc'

interface TaskState {
  selectedIds: ID[]
  filters: TaskFilters
  sort: { field: TaskSortField; direction: SortDirection }
}

interface TaskActions {
  toggleSelected: (id: ID) => void
  setSelected: (ids: ID[]) => void
  clearSelected: () => void
  setFilters: (filters: TaskFilters) => void
  patchFilters: (patch: Partial<TaskFilters>) => void
  resetFilters: () => void
  setSort: (sort: { field: TaskSortField; direction: SortDirection }) => void
}

const defaultFilters: TaskFilters = {}

export const useTaskStore = create<TaskState & TaskActions>((set) => ({
  selectedIds: [],
  filters: defaultFilters,
  sort: { field: 'dueDate', direction: 'asc' },

  toggleSelected: (id) =>
    set((s) => ({
      selectedIds: s.selectedIds.includes(id)
        ? s.selectedIds.filter((x) => x !== id)
        : [...s.selectedIds, id],
    })),
  setSelected: (ids) => set({ selectedIds: ids }),
  clearSelected: () => set({ selectedIds: [] }),
  setFilters: (filters) => set({ filters }),
  patchFilters: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
  resetFilters: () => set({ filters: defaultFilters }),
  setSort: (sort) => set({ sort }),
}))
