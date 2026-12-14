import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Iproduct } from 'src/app/shared/models/products';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  @Input() productArr: Array<Iproduct> = [];
  @Input() editStateId !: string;

  @Output() emitDeleteId: EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditProduct: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();

  constructor() { }

  ngOnInit(): void {
  }

  trackById(index: number, p: Iproduct): string {
    return p.id;
  }

  onProductDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this product whose id ${deleteId}?`);
    if (getConfirm) {
      this.emitDeleteId.emit(deleteId);
    }
  }

  onProductEdit(p : Iproduct) {
    this.emitEditProduct.emit(p);
  }
}
