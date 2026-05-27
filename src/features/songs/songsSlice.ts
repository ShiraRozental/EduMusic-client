import { createSlice}from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SongSearchParams } from "../../types/song.types";

interface SongsState {
  filters: SongSearchParams;
  uploadedSongId: number | null; // לפולינג אחרי upload
}

const initialState: SongsState = {
  filters: {},
  uploadedSongId: null,
};

const songsSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<SongSearchParams>) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = {};
    },
    setUploadedSongId(state, action: PayloadAction<number | null>) {
      state.uploadedSongId = action.payload;
    },
  },
});

export const { setFilters, clearFilters, setUploadedSongId } = songsSlice.actions;
export default songsSlice.reducer;