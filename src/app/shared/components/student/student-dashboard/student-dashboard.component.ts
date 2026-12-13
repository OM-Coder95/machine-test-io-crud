import { Component, OnInit } from '@angular/core';
import { courseArr, studentArr } from 'src/app/shared/consts/student';
import { Istudent } from 'src/app/shared/models/student';
import { ShowMessageService } from 'src/app/shared/services/show-message.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  studentArr: Array<Istudent> = studentArr;
  courseArr: Array<string> = courseArr;
  sendEditStudentObj !: Istudent;

  editStateId !: string;

  constructor(private ShowMessageService: ShowMessageService) { }

  ngOnInit(): void {
  }

  getNewStudent(newStudent: Istudent) {
    this.studentArr.push(newStudent);
    this.ShowMessageService.showSuccessMessage('Student added successfully.');
  }

  getDeleteId(deleteId: string) {
    let getIndex = this.studentArr.findIndex(stu => stu.id === deleteId);
    if (getIndex !== -1) {
      this.studentArr.splice(getIndex, 1);
    }
  }

  getEditStudentObj(editStudentObj: Istudent) {
    this.editStateId = editStudentObj.id;
    this.sendEditStudentObj = editStudentObj;
  }

  getUpdatedStudentObj(updatedObj: Istudent) {
    let getIndex = this.studentArr.findIndex(stu => stu.id === updatedObj.id);
    if (getIndex !== -1) {
      this.studentArr[getIndex] = updatedObj;
      this.editStateId = '';
      this.ShowMessageService.showSuccessMessage('Student Updated Successfully!');
    }
  }

}
