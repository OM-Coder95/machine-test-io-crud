import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ShowMessageService {

  constructor(private MatSnackBar: MatSnackBar) { }

  showSuccessMessage(msg: string) {
    this.MatSnackBar.open(msg, 'Close', {
      duration: 2000,
      horizontalPosition: 'left',
      verticalPosition: 'top'
    })
  }
}
