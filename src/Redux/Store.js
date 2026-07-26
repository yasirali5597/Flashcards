import { configureStore } from "@reduxjs/toolkit";
import flashCardReducer from "./FlaceCardSlice";

export const store = configureStore({
  reducer: {
    flashcards: flashCardReducer,
  },
});



