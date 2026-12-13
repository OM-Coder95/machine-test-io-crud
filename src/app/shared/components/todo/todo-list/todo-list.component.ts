import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todoArr: Array<Itodo> = [];

  @Input() editStateId !: string;

  @Output() emitEditTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitDeleteId: EventEmitter<string> = new EventEmitter<string>();
  @Output() emitIsCompletedState: EventEmitter<any> = new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
  }

  trackById(index: number, todo: Itodo): string {
    return todo.id;
  }

  onTodoEdit(todo: Itodo) {
    this.emitEditTodo.emit(todo);
  }

  onTodoDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this todo whose id is ${deleteId}?`)
    if (getConfirm) {
      this.emitDeleteId.emit(deleteId);
    }
  }

  isCompletedState(todoId: string, eve: Event) {
    let checkbox = eve.target as HTMLInputElement;
    this.emitIsCompletedState.emit({
      id: todoId,
      isCompleted: checkbox.checked
    })
  }

}
