import * as fs from 'fs';
import * as path from 'path';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../models/Todo';

export class TodoService {
  private readonly filePath: string;

  constructor() {
    this.filePath = path.join(__dirname, '../../data/todos.json');
    this.ensureDataFileExists();
  }

  private ensureDataFileExists(): void {
    const dataDir = path.dirname(this.filePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, '[]', 'utf8');
    }
  }

  private readTodos(): Todo[] {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      const todos = JSON.parse(data);
      return todos.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt)
      }));
    } catch {
      return [];
    }
  }

  private writeTodos(todos: Todo[]): void {
    fs.writeFileSync(this.filePath, JSON.stringify(todos, null, 2), 'utf8');
  }

  public getAllTodos(): Todo[] {
    return this.readTodos();
  }

  public getTodoById(id: string): Todo | null {
    const todos = this.readTodos();
    return todos.find(todo => todo.id === id) || null;
  }

  public createTodo(createRequest: CreateTodoRequest): Todo {
    const todos = this.readTodos();
    const newTodo: Todo = {
      id: this.generateId(),
      title: createRequest.title,
      description: createRequest.description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    todos.push(newTodo);
    this.writeTodos(todos);
    return newTodo;
  }

  public updateTodo(id: string, updateRequest: UpdateTodoRequest): Todo | null {
    const todos = this.readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return null;
    }

    const updatedTodo: Todo = {
      ...todos[todoIndex],
      ...updateRequest,
      updatedAt: new Date()
    };

    todos[todoIndex] = updatedTodo;
    this.writeTodos(todos);
    return updatedTodo;
  }

  public deleteTodo(id: string): boolean {
    const todos = this.readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return false;
    }

    todos.splice(todoIndex, 1);
    this.writeTodos(todos);
    return true;
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}