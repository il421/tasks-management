import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

const NAME = "core:store"; // localStorage value key

interface CoreStore {
  isDarkTheme: boolean;
  toggleDarkTheme: () => void;
}

export const useCoreStore = create<CoreStore>()(
  devtools(
    persist(
      (set) => ({
        isDarkTheme: false,
        toggleDarkTheme: () => {
          return set((prevState) => ({ isDarkTheme: !prevState.isDarkTheme }));
        },
      }),
      {
        name: NAME,
        storage: createJSONStorage(() => sessionStorage),
      }
    )
  )
);
