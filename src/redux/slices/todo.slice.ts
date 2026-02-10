import { createSlice } from '@reduxjs/toolkit';
import { TODO_ITEM } from '../../types/todo.types';

interface ToDoState {
  value: number;
  toDoItem: TODO_ITEM[];
}

const initialState: ToDoState = {
  value: 0,
  toDoItem: [],
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState: initialState,
  reducers: {
    addToDoItem(state, action) {
      state.toDoItem = action.payload;
    },
  },
});

export const { addToDoItem } = todoSlice.actions;
