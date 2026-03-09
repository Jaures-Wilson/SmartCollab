/**
 * Slice Redux pour les sprints
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import sprintService from '../services/sprintService';

// État initial
const initialState = {
  sprints: [],
  currentSprint: null,
  loading: false,
  error: null
};

// Actions asynchrones
export const fetchSprintsByProject = createAsyncThunk(
  'sprints/fetchByProject',
  async (projectId, { rejectWithValue }) => {
    try {
      const sprints = await sprintService.getSprintsByProject(projectId);
      return sprints;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchSprintById = createAsyncThunk(
  'sprints/fetchById',
  async (sprintId, { rejectWithValue }) => {
    try {
      const sprint = await sprintService.getSprintById(sprintId);
      return sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createSprint = createAsyncThunk(
  'sprints/create',
  async (sprintData, { rejectWithValue }) => {
    try {
      const data = await sprintService.createSprint(sprintData);
      return data.sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateSprint = createAsyncThunk(
  'sprints/update',
  async ({ sprintId, sprintData }, { rejectWithValue }) => {
    try {
      const data = await sprintService.updateSprint(sprintId, sprintData);
      return data.sprint;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Slice
const sprintSlice = createSlice({
  name: 'sprints',
  initialState,
  reducers: {
    clearCurrentSprint: (state) => {
      state.currentSprint = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch sprints
      .addCase(fetchSprintsByProject.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSprintsByProject.fulfilled, (state, action) => {
        state.loading = false;
        state.sprints = action.payload;
      })
      .addCase(fetchSprintsByProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch sprint by ID
      .addCase(fetchSprintById.fulfilled, (state, action) => {
        state.currentSprint = action.payload;
      })
      // Create sprint
      .addCase(createSprint.fulfilled, (state, action) => {
        state.sprints.push(action.payload);
      })
      // Update sprint
      .addCase(updateSprint.fulfilled, (state, action) => {
        const index = state.sprints.findIndex(s => s.sprint_id === action.payload.sprint_id);
        if (index !== -1) {
          state.sprints[index] = action.payload;
        }
      });
  }
});

export const { clearCurrentSprint } = sprintSlice.actions;
export default sprintSlice.reducer;