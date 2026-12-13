import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoDashboardComponent } from './shared/components/todo/todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './shared/components/todo/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/components/todo/todo-form/todo-form.component';
import { StudentDashboardComponent } from './shared/components/student/student-dashboard/student-dashboard.component';
import { StudentListComponent } from './shared/components/student/student-list/student-list.component';
import { StudentFormComponent } from './shared/components/student/student-form/student-form.component';
import { ProductDashboardComponent } from './shared/components/product/product-dashboard/product-dashboard.component';
import { ProductListComponent } from './shared/components/product/product-list/product-list.component';
import { ProductFormComponent } from './shared/components/product/product-form/product-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatSnackBarModule} from '@angular/material/snack-bar';
import { PostDashboardComponent } from './shared/components/post/post-dashboard/post-dashboard.component';
import { PostListComponent } from './shared/components/post/post-list/post-list.component';
import { PostFormComponent } from './shared/components/post/post-form/post-form.component'

@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoListComponent,
    TodoFormComponent,
    StudentDashboardComponent,
    StudentListComponent,
    StudentFormComponent,
    ProductDashboardComponent,
    ProductListComponent,
    ProductFormComponent,
    PostDashboardComponent,
    PostListComponent,
    PostFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
