import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FilterState {
  openNow: boolean;
  priceRange: string;
  category: string;
}

const initialState: FilterState = {
  openNow: false,
  priceRange: "",
  category: "",
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setOpenNow(state, action: PayloadAction<boolean>) {
      state.openNow = action.payload;
    },
    setPriceRange(state, action: PayloadAction<string>) {
      state.priceRange = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
    },
    clearFilters() {
      return initialState;
    },
  },
});

export const { setOpenNow, setPriceRange, setCategory, clearFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
