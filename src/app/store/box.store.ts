import { computed } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { BoxState, Option } from '../models/types';
import { MOCK_OPTIONS } from '../data/mock-options';

const initialState: BoxState = {
  selections: {},
  activeBoxId: null,
  isOptionSelectorVisible: false
};

export const BoxStore = signalStore(
  { providedIn: 'root' },
  
  // State
  withState(initialState),

  withComputed((store) => ({
    options: computed(() => MOCK_OPTIONS),
    activeBoxSelectedOptionId: computed(() => {
      const activeBoxId = store.activeBoxId();
      if (activeBoxId === null) return null;
      return store.selections()[activeBoxId] || null;
    }),
      totalCalories: computed(() => {
          const selections = store.selections();
          let total = 0;
          Object.values(selections).forEach(optionId => {
              if (optionId !== null) {
                  const option = MOCK_OPTIONS.find(opt => opt.id === optionId);
                  if (option) {
                      total += option.calories;
                  }
              }
          });
          return total;
      })
  })),

  withMethods((store) => ({
    getOptionById(id: number): Option | undefined {
      return MOCK_OPTIONS.find(opt => opt.id === id);
    },


    getBoxSelection(boxId: number): number | null {
      return store.selections()[boxId] || null;
    },

    isBoxActive(boxId: number): boolean {
      return store.activeBoxId() === boxId;
    },

    selectBox(boxId: number): void {
      patchState(store, {
        activeBoxId: boxId,
        isOptionSelectorVisible: true
      });
    },

    selectOption(boxId: number, optionId: number): void {
      const newSelections = {
        ...store.selections(),
        [boxId]: optionId
      };

      patchState(store, {
        selections: newSelections
      });
      this.saveState(newSelections);
      this.advanceToNextBox(boxId);
    },

    advanceToNextBox(currentBoxId: number): void {
      const nextBoxId = currentBoxId + 1;

      if (nextBoxId <= 10) {
        patchState(store, {
          activeBoxId: nextBoxId
        });
      } else {
        patchState(store, {
          activeBoxId: null,
          isOptionSelectorVisible: false
        });
      }
    },

    clearAll(): void {
      patchState(store, {
        selections: {},
        activeBoxId: null,
        isOptionSelectorVisible: false
      });
      this.saveState({});
    },

    saveState(selections: Record<number, number | null>): void {
      const STORAGE_KEY = 'box-selections-signals';
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
    },

    loadState(): void {
      const STORAGE_KEY = 'box-selections-signals';
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        try {
          const selections: Record<number, number | null> = JSON.parse(stored);
          patchState(store, { selections });
        } catch (e) {
          console.error('Error loading state from localStorage:', e);
        }
      }
    }
  }))
);
