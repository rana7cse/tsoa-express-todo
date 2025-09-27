import {
  Body,
  Controller,
  Delete,
  Get,
  Path,
  Post,
  Put,
  Route,
  SuccessResponse,
  Tags,
} from 'tsoa';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../models/Todo';
import { TodoService } from '../services/TodoService';

@Route('todos')
@Tags('Todo')
export class TodoController extends Controller {
  private todoService: TodoService;

  constructor() {
    super();
    this.todoService = new TodoService();
  }

  @Get()
  @SuccessResponse(200, 'Retrieved all todos')
  public async getAllTodos(): Promise<Todo[]> {
    return this.todoService.getAllTodos();
  }

  @Get('{id}')
  @SuccessResponse(200, 'Retrieved todo')
  public async getTodoById(@Path() id: string): Promise<Todo> {
    const todo = this.todoService.getTodoById(id);
    if (!todo) {
      this.setStatus(404);
      throw new Error('Todo not found');
    }
    return todo;
  }

  @Post()
  @SuccessResponse(201, 'Todo created')
  public async createTodo(@Body() createRequest: CreateTodoRequest): Promise<Todo> {
    const todo = this.todoService.createTodo(createRequest);
    this.setStatus(201);
    return todo;
  }

  @Put('{id}')
  @SuccessResponse(200, 'Todo updated')
  public async updateTodo(
    @Path() id: string,
    @Body() updateRequest: UpdateTodoRequest
  ): Promise<Todo> {
    const todo = this.todoService.updateTodo(id, updateRequest);
    if (!todo) {
      this.setStatus(404);
      throw new Error('Todo not found');
    }
    return todo;
  }

  @Delete('{id}')
  @SuccessResponse(204, 'Todo deleted')
  public async deleteTodo(@Path() id: string): Promise<void> {
    const deleted = this.todoService.deleteTodo(id);
    if (!deleted) {
      this.setStatus(404);
      throw new Error('Todo not found');
    }
    this.setStatus(204);
  }
}
