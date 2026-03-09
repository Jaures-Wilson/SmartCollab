/**
 * Slice Redux pour l'UI
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
  showModal: false,
  modalContent: null,
  globalLoading: false,
  sidebarOpen: true
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        message: action.payload.message,
        type: action.payload.type || 'info',
        duration: action.payload.duration || 3000
      });
    },
    hideNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        n => n.id !== action.payload
      );
    },
    openModal: (state, action) => {
      state.showModal = true;
      state.modalContent = action.payload;
    },
    closeModal: (state) => {
      state.showModal = false;
      state.modalContent = null;
    },
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    }
  }
});

export const {
  showNotification,
  hideNotification,
  openModal,
  closeModal,
  setGlobalLoading,
  toggleSidebar
} = uiSlice.actions;

export default uiSlice.reducer;