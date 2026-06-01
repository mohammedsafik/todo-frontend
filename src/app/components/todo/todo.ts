import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { Todo } from '../../models/todo';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent implements OnInit {

  todos: Todo[] = [];
  title = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todos = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  addTodo() {

    if (!this.title.trim()) return;

    this.todoService.addTodo({
      title: this.title
    }).subscribe({

      next: () => {
        this.title = '';
        this.loadTodos();
      },

      error: (err) => {
        console.error(err);
      }

    });
  }

  toggleTodo(id: number) {
    this.todoService.updateTodo(id)
      .subscribe({
        next: () => this.loadTodos(),
        error: (err) => console.error(err)
      });
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id)
      .subscribe({
        next: () => this.loadTodos(),
        error: (err) => console.error(err)
      });
  }
}