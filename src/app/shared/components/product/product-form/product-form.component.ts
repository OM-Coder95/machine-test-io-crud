import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/shared/models/products';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {


  @ViewChild("form") productForm !: NgForm;

  @Input() getEditProduct !: Iproduct;

  @Output() emitNewProduct: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();
  @Output() emitUpdatedProduct: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();

  isInEditMode: boolean = false;
  editId !: string;

  constructor(private UniqueIdService: UniqueIdService) { }

  ngOnInit(): void {
  }

  onProductAdd() {
    if(this.productForm.form.invalid) {
      return;
    }
    let newProduct = {
      ...this.productForm.form.value, id: this.UniqueIdService.getUniqueId()
    }

    this.emitNewProduct.emit(newProduct);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['getEditProduct'].currentValue) {
      this.isInEditMode = true;
      this.editId = changes['getEditProduct'].currentValue.id;
      this.productForm.form.patchValue(changes['getEditProduct'].currentValue);
    }
  }

  onProductUpdate() {
    if(this.productForm.invalid) {
      this.productForm.form.markAllAsTouched();
    } else {
      let updateId = this.editId;
      let updatedProduct = {
        ...this.productForm.form.value, id : updateId
      }
      this.productForm.form.reset();
      this.isInEditMode = false;
      this.editId = '';
      this.emitUpdatedProduct.emit(updatedProduct);
    }

  }

}
