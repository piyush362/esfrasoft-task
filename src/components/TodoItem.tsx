import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { TODO_ITEM } from '../types/todo.types';
import { useNavigation } from '@react-navigation/native';
import { updateTaskService } from '../services/todoServices';
import { getErrorMessage } from '../utils/utils';
import { Trash } from 'lucide-react-native';

interface Props {
  item: TODO_ITEM;
  onUpdate: (id: number | string) => void;
  onDelete: (id: number | string) => void;
}

export default function TodoItem(props: Props) {
  const { item, onUpdate, onDelete } = props;
  const isCompleted = item.completed;

  const navigation = useNavigation();

  const handleEditNavigation = () => {
    // navigation.navigate({
    //   name: 'UpdateTaskScreen',
    //   params: {
    //     id: item.id,
    //   },
    // } as never);
  };

  const updateTask = async () => {
    // try {
    //   const response = await updateTaskService(item.id);
    // } catch (error) {
    //   const message = getErrorMessage(error);
    //   Alert.alert(message);
    // }
    onUpdate(item.id);
  };

  const deleteTask = async () => {
    onDelete(item.id);
  };

  return (
    <TouchableOpacity onPress={handleEditNavigation} style={styles.container}>
      <Text style={{ width: '10%' }}>{item.id}:</Text>
      <Text style={{ width: '70%' }}>{item.title}</Text>
      <TouchableOpacity onPress={() => deleteTask()} style={{}}>
        <Trash />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => updateTask()} style={styles.checkbox}>
        {isCompleted && <Text>✓</Text>}
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    marginVertical: 5,
    borderRadius: 10,
    // justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 5,
    borderColor: 'gray',
    backgroundColor: 'white',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
