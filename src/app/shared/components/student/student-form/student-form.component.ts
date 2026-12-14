import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { courseArr } from 'src/app/shared/consts/student';
import { Istudent } from 'src/app/shared/models/student';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @Input() courseArr: Array<string> = courseArr;
  @Input() getEditStudentObj !: Istudent;

  @Output() emitNewStudent: EventEmitter<Istudent> = new EventEmitter<Istudent>();
  @Output() emitUpdatedStudentObj : EventEmitter<Istudent> = new EventEmitter<Istudent>();

  @ViewChild('form') studentForm !: NgForm;
  isInEditMode !: boolean;
  editId !: string;


  constructor(private UniqueIdService: UniqueIdService) { }

  ngOnInit(): void {
  }

  onStudentAdd() {
    if(this.studentForm.form.invalid) {
      return;
    }
    let newStudent = {
      ...this.studentForm.form.value, id: this.UniqueIdService.getUniqueId()
    }
    this.studentForm.form.reset();
    this.emitNewStudent.emit(newStudent);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['getEditStudentObj'].currentValue) {
      this.isInEditMode = true;
      this.editId = changes['getEditStudentObj'].currentValue.id;
      this.studentForm.form.patchValue(changes['getEditStudentObj'].currentValue);
    }
  }

  onStudentUpdate() {
    if(this.studentForm.invalid) {
      this.studentForm.form.markAllAsTouched();
    } else {
      let updateId = this.editId;
      let updatedStudentObj = {
        ...this.studentForm.form.value, id : updateId
      }
      this.studentForm.form.reset();
      this.editId = '';
      this.isInEditMode = false;
      this.emitUpdatedStudentObj.emit(updatedStudentObj);
    }
  }

}
