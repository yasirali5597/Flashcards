import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cards: [],
};

const flashCardSlice = createSlice({
  name: "MyFlashCards",
  initialState,

  reducers: {
    addTerm: (state, action) => {
      state.cards.push(action.payload);
    },

    deleteTerm: (state, action) => {
      state.cards = state.cards.filter(
        (_, index) => index !== action.payload
      );
    },

    updateTerm: (state, action) => {
      const { index, data } = action.payload;
      if (state.cards[index]) {
        state.cards[index] = data;
      }
    },

    clearTerms: (state) => {
      state.cards = [];
    },
  },
});

export const { addTerm, deleteTerm, updateTerm, clearTerms } =
  flashCardSlice.actions;

export default flashCardSlice.reducer;