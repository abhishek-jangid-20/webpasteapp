import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const initialState = {
  paste: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : []
}

export const pasteslice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addtopaste: (state, action) => {
      const paste = action.payload;
      // Fix strict equality check to prevent adding same paste twice if needed, 
      // but usually we check title ?? For now ensuring ID uniqueness which is key.
      const existingpaste = state.paste.find((p) => p._id === paste._id);

      if (existingpaste) {
        toast.error("Paste already exists");
        return;
      }

      state.paste.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.paste));
      toast.success("Paste created successfully");
    },
    updatetopaste: (state, action) => {
      const paste = action.payload;
      const index = state.paste.findIndex((p) => p._id === paste._id);

      if (index >= 0) {
        state.paste[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.paste));
        toast.success("Paste updated");
      }
    },
    resetallpaste: (state, action) => {
      state.paste = [];
      localStorage.setItem("pastes", JSON.stringify(state.paste));
      toast.error("All pastes reset"); // Changed to error just to match typical "destructive" toast style or keep success? User used success. I'll stick to success or neutral.
    },
    removefrompaste: (state, action) => {
      const pasteId = action.payload;
      console.log(pasteId);
      const index = state.paste.findIndex((p) => p._id === pasteId);

      if (index >= 0) {
        state.paste.splice(index, 1);
        localStorage.setItem("pastes", JSON.stringify(state.paste));
        toast.success("Paste removed successfully");
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addtopaste, updatetopaste, resetallpaste, removefrompaste } = pasteslice.actions
export default pasteslice.reducer