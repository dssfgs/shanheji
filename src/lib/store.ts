import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Style } from "@/lib/content";
import type { PlanResult } from "@/lib/plan";

export type SavedTrip = {
  id: string;
  title: string;
  createdAt: string;
  cities: string[];
  days: number;
  travelers: number;
  style: Style;
  from: string;
  plan: PlanResult;
  note: string;
};

export type LocalNote = {
  id: string;
  slug: string;
  author: string;
  text: string;
  at: string;
};

type Draft = {
  cities: string[];
  days: number;
  travelers: number;
  style: Style;
  from: string;
};

type TripState = Draft & {
  hydrated: boolean;
  trips: SavedTrip[];
  notes: LocalNote[];
  saveTrip: (trip: SavedTrip) => void;
  removeTrip: (id: string) => void;
  setDraft: (patch: Partial<Draft>) => void;
  toggleCity: (slug: string) => void;
  addNote: (note: LocalNote) => void;
};

const initial: Draft = {
  cities: ["beijing", "hangzhou"],
  days: 6,
  travelers: 2,
  style: "舒適",
  from: "香港",
};

export const useTrips = create<TripState>()(
  persist(
    (set) => ({
      ...initial,
      hydrated: false,
      trips: [],
      notes: [],
      saveTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips].slice(0, 24) })),
      removeTrip: (id) => set((state) => ({ trips: state.trips.filter((t) => t.id !== id) })),
      setDraft: (patch) => set(patch),
      toggleCity: (slug) =>
        set((state) => {
          const has = state.cities.includes(slug);
          const cities = has ? state.cities.filter((c) => c !== slug) : [...state.cities, slug];
          return { cities };
        }),
      addNote: (note) => set((state) => ({ notes: [note, ...state.notes].slice(0, 40) })),
    }),
    {
      name: "shanheji-v1",
      partialize: (state) => ({
        cities: state.cities,
        days: state.days,
        travelers: state.travelers,
        style: state.style,
        from: state.from,
        trips: state.trips,
        notes: state.notes,
      }),
      onRehydrateStorage: () => () => {
        useTrips.setState({ hydrated: true });
      },
      skipHydration: true,
    },
  ),
);
