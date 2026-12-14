import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { retry } from 'rxjs';
import { Ipost } from 'src/app/shared/models/post';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild('form') postForm !: NgForm;

  @Input() getEditPostObj !: Ipost;

  @Output() emitNewPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();
  @Output() emitUpdatedPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();

  constructor(private UniqueIdService: UniqueIdService) { }

  ngOnInit(): void {
  }

  onPostAdd() {
    if (this.postForm.form.invalid) {
      return;
    }
    let newPost = {
      ...this.postForm.form.value, id: this.UniqueIdService.getUniqueId()
    }

    this.postForm.form.reset();
    this.emitNewPost.emit(newPost);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['getEditPostObj'].currentValue) {
      this.isInEditMode = true;
      this.editId = changes['getEditPostObj'].currentValue.id;
      this.postForm.form.patchValue(changes['getEditPostObj'].currentValue)
    }
  }

  onPostUpdate() {
    if (this.postForm.invalid) {
      this.postForm.form.markAllAsTouched();
    } else {
      let updateId = this.editId;
      let updatedPost = {
        ...this.postForm.form.value, id: updateId
      }
      this.postForm.form.reset();
      this.isInEditMode = false;
      this.editId = '';
      this.emitUpdatedPost.emit(updatedPost);
    }
  }

}
