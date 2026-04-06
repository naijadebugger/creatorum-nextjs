import { create } from "zustand";

type CreatorTabType = 'tracks' | 'revenue' | 'audience' | 'settings';

interface CreatorTabState {
  activeTab: CreatorTabType;
}

interface CreatorTabAction {
    setActiveTab: (tab: CreatorTabType) => void;
}

export const useCreatorStore = create<CreatorTabState & CreatorTabAction>((set) => ({
   activeTab: 'tracks',
    // setActiveTab: (tab) => set((state) => ({
    //     activeTab: state.activeTab
    // })),
    setActiveTab: (tab) => set(() => ({
        activeTab: tab
    })),
}))
