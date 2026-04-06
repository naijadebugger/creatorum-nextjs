// Opening/Closing the Share Modal

import { create } from "zustand";

interface ShareModalState {
  isShareModalOpen: boolean;
}

interface ShareModalAction {
  openShareModal: () => void;
  closeShareModal: () => void;
}

export const useShareModal = create<ShareModalState & ShareModalAction>((set) => ({
    isShareModalOpen: false,

    openShareModal: () => set({ isShareModalOpen: true }),
    closeShareModal: () => set({ isShareModalOpen: false })
}))