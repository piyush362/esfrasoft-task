// Fetch Tasks: GET /todos?_limit=10
// Add Task: POST /todos (Payload: { title: string, completed: boolean })
// Update Task (Mark as Completed): PUT /todos/{id}
// Delete Task: DELETE /todos/{id}

import axios from 'axios';
import { BASE_URL } from '../../app.env';

export const fetchTaskService = async ({ limit = 10 }: { limit?: number }) => {
  // i will use try catch in the main calling function
  const response = await axios({
    method: 'GET',
    url: `${BASE_URL}/todos?_limit=${limit}`,
  });
  return response.data;
};

export const addTaskService = async (title: string, completed: boolean) => {
  // i will use try catch in the main calling function
  console.log('add task service', title, completed);
  const response = await axios({
    method: 'POST',
    url: `${BASE_URL}/todos`,
  });
  return response.data;
};

export const updateTaskService = async (id: number | string) => {
  // i will use try catch in the main calling function
  console.log('update task service', id);
  const response = await axios({
    method: 'PUT',
    url: `${BASE_URL}/todos/${id}`,
  });
  return response.data;
};
export const deleteTaskService = async (id: number | string) => {
  // i will use try catch in the main calling function
  console.log('delete task service', id);
  const response = await axios({
    method: 'DELETE',
    url: `${BASE_URL}/todos/${id}`,
  });
  return response.data;
};
