import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/ScreenWrapper.component';
import HeaderNavigation from '../components/HeaderNavigation';
import { deleteTaskService, updateTaskService } from '../services/todoServices';
import { getErrorMessage } from '../utils/utils';
import LoadingModal from '../components/LoadingModal';
import TodoItem from '../components/TodoItem';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import useTodo from '../hooks/useTodo';

// FUTURE OPTIMIZATION
// we can have filters, based on the isCompleted, 
// we have search option based on the text

export default function TodoListScreen() {
  const navigation = useNavigation();
  const { getTodoList, isTodoListLoading } = useTodo();
  const { toDoItem } = useSelector((state: RootState) => state.todo);

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // api is calling with the correct id, but i am not sur why it is not showing in the ui and updating the data
  // may be is it because data is not depend on any user because we are not using any auth method here,
  // but api is calling with the correct id

  // it is not mention in the task that i need to make sure the task is updated or deleted in ui with locally,
  // so i am assuming that it is just for test, and this things can be handled locally but it is not suppose to do locallaly, it should update the databasee
  const handleUpdateTask = async (id: number | string) => {
    try {
      setIsLoading(true);
      const response = await updateTaskService(id);
      console.log('update task rsponse', response);
      Alert.alert('Task updated successfully');
    } catch (error) {
      const message = getErrorMessage(error);
      Alert.alert(message);
    } finally {
      setIsLoading(false);
      getTodoList();
    }
  };

  // api is calling with the correct id, but i am not sur why it is not showing in the ui and updating the data
  // may be is it because data is not depend on any user because we are not using any auth method here,
  // but api is calling with the correct id

  // it is not mention in the task that i need to make sure the task is updated or deleted in ui with locally,
  // so i am assuming that it is just for test, and this things can be handled locally but it is not suppose to do locallaly, it should update the databasee
  const handleDeleteTask = async (id: number | string) => {
    try {
      setIsLoading(true);
      const response = await deleteTaskService(id);
      console.log('delete task rsponse', response);
      Alert.alert('Task Deleted successfully');
    } catch (error) {
      const message = getErrorMessage(error);
      Alert.alert(message);
    } finally {
      setIsLoading(false);
      getTodoList();
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getTodoList();
    }, []),
  );

  // we can also make the button component for reuse
  const renderAddTaskButton = () => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('AddNewTaskScreen' as never)}
        style={styles.addButtonStyle}
      >
        <Text style={{ color: '#fff' }}>Add Task</Text>
      </TouchableOpacity>
    );
  };

  const renderTodoList = () => {
    return (
      <FlatList
        data={toDoItem ?? []}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onUpdate={(id: number | string) => {
              Alert.alert('Update Task', 'Are you sure?', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {
                  text: 'Update',
                  onPress: async () => {
                    handleUpdateTask(id);
                  },
                },
              ]);
            }}
            onDelete={(id: number | string) => {
              Alert.alert('Delete Task', 'Are you sure?', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {
                  text: 'Delete',
                  onPress: async () => {
                    handleDeleteTask(id);
                  },
                },
              ]);
            }}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={getTodoList} />
        }
      />
    );
  };

  return (
    <ScreenWrapper
      backgroundColor="#e1f3ef"
      header={<HeaderNavigation title="My TODO List" />}
    >
      <LoadingModal
        isVisible={isTodoListLoading || isLoading}
        message={isLoading ? 'Updating Task' : 'Getting Task'}
      />
      {renderAddTaskButton()}
      {renderTodoList()}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  addButtonStyle: {
    backgroundColor: 'green',
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },
});
