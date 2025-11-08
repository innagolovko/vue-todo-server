<template>
  <div class="container todo-app">
    <h1 class="title">Todo List</h1>
    <TodoForm @add-todo="addTodo" />

    <TodoList :todos="todos" @complete-todo="completeTodo" @remove-todo="removeTodo" />

    <TodoFooter
      v-if="todos.length"
      :remaining="remainingTodos"
      @clear-completed="clearCompleted"
      @clear-all="clearAll(todo.id)"
    />
    <div v-show="isLoading">Загрузка...</div>
    <div v-if="error">Произошла ошибка: {{ error }}</div>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue';
import { useFetch } from './composables/useFetch';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';
import TodoFooter from './components/TodoFooter.vue';

const todos = reactive([]);
const { isLoading, error, fetchData } = useFetch();


const fetchTodos = async () => {
  const data = await fetchData('http://localhost:3000/todos');
  todos.splice(0, todos.length, ...data); 
}

// Добавляем задачу
const addTodo = async () => {
  const newTodoText = document.getElementById('newTodo').value;
  const newTodo = { id: new Date(), text: newTodoText, completed: false }
  fetchData('http://localhost:3000/todos', {
    method: 'POST',
    body: newTodo,
    headers: {'Content-Type': 'application/json'},
  }).then(() => {
    fetchTodos(); 
  });
}

// Удаляем задачу
const removeTodo = async (id) => {
  fetchData(`http://localhost:3000/todos/${id}`, {
    method: 'DELETE',
  }).then(() => {
    fetchTodos();
  });
}

// Сколько осталось заданий
const remainingTodos = computed(() =>
  todos.filter((todo) => !todo.completed).length
);

 const completeTodo = async (todo) => {
  const updatedTodo = { ...todo, completed: true }
  fetchData(`http://localhost:3000/todos/${todo.id}`, {
    method: 'PATCH',
    body: updatedTodo,
    headers: { 'Content-Type': 'application/json' },
  }).then(() => {
      fetchTodos();
    });
}

// Удалить завершённые задания
const clearCompleted = async (id) => {
      fetchData(`http://localhost:3000/todos/${id}`, {
      method: 'DELETE',
      body: clearCompleted,
      headers: { 'Content-Type': 'application/json' },
    }).then(() => {
      fetchTodos();
    })
  }

// Удалить завершённые задания
/*const clearCompleted = () => {
  for (let i = todos.length - 1; i >= 0; i--) {
    if (todos[i].completed) {
      todos.splice(i, 1)
    }
  }
}*/


// Очистить список
/*const clearAll = () => {
  todos.splice(0, todos.length)
}*/


// Очистить список
const clearAll = async () => {
  fetchData('http://localhost:3000/todos', {
    method: 'DELETE',
  }).then(() => {
    fetchTodos();
  })
};

onMounted(() => {
  fetchTodos();
})
</script>

<style src="./App.css"></style>
