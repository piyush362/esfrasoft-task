import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../components/ScreenWrapper.component';
import HeaderNavigation from '../components/HeaderNavigation';
import LoadingModal from '../components/LoadingModal';
import { getErrorMessage } from '../utils/utils';
import { addTaskService } from '../services/todoServices';
import { useNavigation } from '@react-navigation/native';

export default function AddNewTaskScreen() {
  const [text, setText] = React.useState('');
  const [isCompleted, setIsCompleted] = React.useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();

  const handleSubmit = async () => {
    if (text.trim() === '') {
      Alert.alert('Title is required');
      return;
    }
    //  (Payload: { title: string, completed: boolean })
    // const payload = {
    //   title: text,
    //   completed: isCompleted ?? false,
    // };

    try {
      setIsLoading(true);
      const response = await addTaskService(text, isCompleted ?? false);
      console.log(response);
      navigation.goBack();
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      Alert.alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // we can also make our custom inputs component for reuse
  const renderInputForm = () => {
    return (
      <View style={{ flex: 1, paddingTop: 20 }}>
        <Text style={{ marginBottom: 5, color: 'black' }}>Title</Text>
        <TextInput
          placeholder="Title"
          placeholderTextColor={'gray'}
          style={{
            backgroundColor: '#fff',
            height: 50,
            paddingHorizontal: 10,
            borderRadius: 10,
            color: 'black',
          }}
          value={text}
          onChangeText={setText}
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 15,
            marginVertical: 10,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setIsCompleted(!isCompleted);
            }}
            style={styles.checkbox}
          >
            {isCompleted && <Text>✓</Text>}
          </TouchableOpacity>
          <Text style={{ fontSize: 15 }}>Is Completed</Text>
        </View>
        {renderAddTaskButton()}
      </View>
    );
  };

  const renderAddTaskButton = () => {
    return (
      <TouchableOpacity
        onPress={() => handleSubmit()}
        style={styles.addButtonStyle}
      >
        <Text style={{ color: '#fff' }}>Add Task</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWrapper
      backgroundColor="#e1f3ef"
      header={<HeaderNavigation title="ADD TODO ITEM" />}
    >
      <LoadingModal isVisible={isLoading} message="Todo List adding ..." />
      {renderInputForm()}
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
    marginVertical: 25,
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
