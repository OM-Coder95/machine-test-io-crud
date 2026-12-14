import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/shared/models/todo';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isInEditMode: boolean = false;
  @Output() emitNewTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitUpdatedTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  @ViewChild("form") todoForm !: NgForm;

  @Input() getEditTodo !: Itodo;
  editId !: string;

  constructor(private UniqueIdService: UniqueIdService) { }

  ngOnInit(): void {
  }

  onTodoAdd() {
    if (this.todoForm.form.invalid) {
      return;
    }
    let newTodo = {
      ...this.todoForm.form.value, id: this.UniqueIdService.getUniqueId()
    }
    this.todoForm.form.reset();
    this.emitNewTodo.emit(newTodo);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['getEditTodo'].currentValue) {
      this.isInEditMode = true;
      this.editId = changes['getEditTodo'].currentValue.id;
      this.todoForm.form.patchValue(changes['getEditTodo'].currentValue);
    }
  }

  onTodoUpdate() {
    if (this.todoForm.invalid) {
      this.todoForm.form.markAllAsTouched();
    } else {
      let updateId = this.editId;
      let updatedTodo = {
        ...this.todoForm.form.value, id: updateId
      }
      this.todoForm.form.reset()
      this.isInEditMode = false;
      this.editId = '';
      this.emitUpdatedTodo.emit(updatedTodo);
    }
  }
}
