import { Router } from 'express';
import { TodoController } from './controllers/TodoController';
import { createHandler } from './utils';

export function RegisterRoutes(app: Router) {
  app.get('/todos', createHandler(TodoController, 'getAllTodos'));
  app.get('/todos/:id', createHandler(TodoController, 'getTodoById'));
  app.post('/todos', createHandler(TodoController, 'createTodo'));
  app.put('/todos/:id', createHandler(TodoController, 'updateTodo'));
  app.delete('/todos/:id', createHandler(TodoController, 'deleteTodo'));
}
