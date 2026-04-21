import { create } from 'zustand';

type AudienceTab = 'digital' | 'products' | 'fundIt' | 'links';
type CreatorProfileTab = 'projects' | 'links' | 'platforms';
type CreatorViewTab = 'tracks' | 'revenue' | 'audience';

interface TabState {
  activeAudienceTab: AudienceTab;
  activeCreatorProfileTab: CreatorProfileTab;
  activeCreatorViewTab: CreatorViewTab;
}

interface TabActions {
  setAudienceTab: (tab: AudienceTab) => void;
  setCreatorProfileTab: (tab: CreatorProfileTab) => void;
  setCreatorViewTab: (tab: CreatorViewTab) => void;
}

export const useTabStore = create<TabState & TabActions>((set) => ({
  activeAudienceTab: 'digital',
  activeCreatorProfileTab: 'links',
  activeCreatorViewTab: 'tracks',

  // setAudienceTab: (tab) => set({ activeAudienceTab: tab }),
  // setAudienceTab: (tab) => set((state)) => ({ 
  //   ...state,
  //   activeAudienceTab: tab 
  // })),
//   setAudienceTab: (tab) => set((state)) => ({ 
//     ...state,
//     activeAudienceTab: tab 
// })),
setAudienceTab: (tab) => set((state) => ({ 
    ...state,
    // activeAudienceTab: tab 
    activeTab: tab
})),
  setCreatorProfileTab: (tab) => set({ activeCreatorProfileTab: tab }),
  setCreatorViewTab: (tab) => set({ activeCreatorViewTab: tab }),
}));