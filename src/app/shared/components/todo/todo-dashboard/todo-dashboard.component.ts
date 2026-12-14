import { Component, OnInit } from '@angular/core';
import { todoArr } from 'src/app/shared/consts/todo';
import { Itodo } from 'src/app/shared/models/todo';
import { ShowMessageService } from 'src/app/shared/services/show-message.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr: Array<Itodo> = todoArr;
  sendEditTodo !: Itodo;

  editStateId !: string;
  constructor(private ShowMessageService: ShowMessageService) { }

  ngOnInit(): void {
  }

  getNewTodo(newTodo: Itodo) {
    this.todoArr.push(newTodo);
    this.ShowMessageService.showSuccessMessage('Todo added successfully.')
  }

  getEditTodo(editTodo: Itodo) {
    this.editStateId = editTodo.id;
    this.sendEditTodo = editTodo;
  }

  getUpdatedTodo(updatedTodo: Itodo) {
    let getIndex = this.todoArr.findIndex(todo => todo.id === updatedTodo.id);
    if (getIndex !== -1) {
      this.todoArr[getIndex] = updatedTodo;
      this.editStateId = '';
      this.ShowMessageService.showSuccessMessage('Todo Updated Successfully.');
    }
  }

  getDeleteId(deleteId: string) {
    let getIndex = this.todoArr.findIndex(todo => todo.id === deleteId);
    if (getIndex !== -1) {
      this.todoArr.splice(getIndex, 1);
      this.ShowMessageService.showSuccessMessage('Todo Deleted Successfully!')
    }
  }

  getIsCompletedState(obj: any) {
    let todo = this.todoArr.find(todo => todo.id === obj.id);
    if (todo) {
      todo.isCompleted = obj.isCompleted
      this.ShowMessageService.showSuccessMessage('IsCompleted state updated.')
    }
  }

}
