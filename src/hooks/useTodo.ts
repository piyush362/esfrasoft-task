import { Alert, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { fetchTaskService } from '../services/todoServices';
import { useDispatch } from 'react-redux';
import { addToDoItem } from '../redux/slices/todo.slice';
import { getErrorMessage } from '../utils/utils';
import { TODO_ITEM } from '../types/todo.types';

interface UseTodoReturnItem {
  todoList: TODO_ITEM[];
  isTodoListLoading: boolean;
  getTodoList: () => void;
}

export default function useTodo(): UseTodoReturnItem {
  const [isTodoListLoading, setIsTodoListLoading] = useState<boolean>(false);
  const dispatch = useDispatch();

  const init = async () => {
    // we can also use this fun to fetch the data, if the data is store in the local storage, 
    // can be call when the app is mount, 
    // can be helpful for offline support notes application 
  }

  // future optimization we can make the pagination function to make the large item list with pagination for infinite scroll
  // we can also store the data in the redux store

  // pagination is not mentions in the task, but it is possibel
  const getTodoList = async () => {
    try {
      setIsTodoListLoading(true);
      const todoList = await fetchTaskService({ limit: 10 });
      console.log('TODO LIST', todoList);
      dispatch(addToDoItem(todoList));
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      // we can also use toast or snackbar
      Alert.alert(errorMessage);
    } finally {
      setIsTodoListLoading(false);
    }
  };

  return {
    todoList: [],
    isTodoListLoading,
    getTodoList,
  };
}
