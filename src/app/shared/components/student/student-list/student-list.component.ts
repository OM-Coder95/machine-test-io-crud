import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { studentArr } from 'src/app/shared/consts/student';
import { Istudent } from 'src/app/shared/models/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  @Input() studentArr: Array<Istudent> = studentArr;

  @Output() emitDeleteId: EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditStudentObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();

  @Input() editStateId !: string;
  constructor() { }

  ngOnInit(): void {
  }

  trackById(index: number, s: Istudent): string {
    return s.id;
  }

  onStudentDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this student whose id is ${deleteId}?`);
    if (getConfirm) {
      this.emitDeleteId.emit(deleteId);
    }
  }

  onStudentEdit(editStudentObj: Istudent) {
    this.emitEditStudentObj.emit(editStudentObj);
  }
}
