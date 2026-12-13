import { Component, OnInit } from '@angular/core';
import { get } from 'http';
import { postArr } from 'src/app/shared/consts/post';
import { Ipost } from 'src/app/shared/models/post';
import { ShowMessageService } from 'src/app/shared/services/show-message.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postArr: Array<Ipost> = postArr;
  editPostObj !: Ipost;
  editStateId !: string;

  constructor(private ShowMessageService: ShowMessageService) { }

  ngOnInit(): void {
  }

  getNewPost(newPost: Ipost) {
    this.postArr.push(newPost);
    this.ShowMessageService.showSuccessMessage('Post Added Successfully!');
  }

  getDeleteId(deleteId: string) {
    let getIndex = this.postArr.findIndex(post => post.id === deleteId);
    if (getIndex !== -1) {
      this.postArr.splice(getIndex, 1);
      this.ShowMessageService.showSuccessMessage('Post Deleted Successfully!');
    }
  }

  getEditPost(editPost: Ipost) {
    this.editStateId = editPost.id;
    this.editPostObj = editPost;
  }

  getUpdatedPost(updatedPost: Ipost) {
    let getIndex = this.postArr.findIndex(post => post.id === updatedPost.id);
    if (getIndex !== -1) {
      this.postArr[getIndex] = updatedPost;
      this.editStateId = '';
      this.ShowMessageService.showSuccessMessage('Post Updated Successfully!');
    }
  }

}
