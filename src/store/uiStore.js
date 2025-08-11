import { create } from "zustand";

export const useUIStore = create((set) => {
  let initialTab = "overview";

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("seletHeaderTab");
    if (stored) {
      initialTab = stored;
    }
  }

  return {
    seletHeaderTab: initialTab,

    setSeletHeaderTab: (tab) => {
      localStorage.setItem("seletHeaderTab", tab);
      set({ seletHeaderTab: tab });
    },
  };
});
