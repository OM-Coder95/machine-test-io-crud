import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from 'src/app/shared/models/post';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {

  @Input() postArr: Array<Ipost> = [];

  @Input() editStateId !: string;

  @Output() emitDeleteId: EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();
  constructor() { }

  ngOnInit(): void {
  }

  trackById(index: number, post: Ipost): string {
    return post.id;
  }

  onPostDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this post whose id is ${deleteId}?`);
    if (getConfirm) {
      this.emitDeleteId.emit(deleteId);
    }
  }

  onPostEdit(post: Ipost) {
    this.emitEditPost.emit(post);
  }
}
