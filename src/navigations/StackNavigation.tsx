import { createStackNavigator } from '@react-navigation/stack';

import TodoListScreen from '../screens/TodoList.Screen';
import AddNewTaskScreen from '../screens/AddNewTask.Screen';
import UpdateTaskScreen from '../screens/UpdateTask.Screen';

interface ScreenType {
  id: number;
  name: string;
  component: any;
}

const SCREENS: ScreenType[] = [
  {
    id: 1,
    name: 'TodoListScreen',
    component: TodoListScreen,
  },
  {
    id: 2,
    name: 'AddNewTaskScreen',
    component: AddNewTaskScreen,
  },
  {
    id: 3,
    name: 'UpdateTaskScreen',
    component: UpdateTaskScreen, // not in use, because update task only update the status
  },
];

const Stack = createStackNavigator();
function MyStack() {
  return (
    <Stack.Navigator>
      {SCREENS.map((screen: ScreenType) => {
        return (
          <Stack.Screen
            key={screen.id}
            name={screen.name}
            component={screen.component}
            options={{
              headerShown: false, // i will use my own custom header
            }}
          />
        );
      })}
    </Stack.Navigator>
  );
}

export default MyStack;
