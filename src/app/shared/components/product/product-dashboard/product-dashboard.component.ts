import { Component, Input, OnInit } from '@angular/core';
import { productArr } from 'src/app/shared/consts/product';
import { Iproduct } from 'src/app/shared/models/products';
import { ShowMessageService } from 'src/app/shared/services/show-message.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  productArr: Array<Iproduct> = productArr;
  sendEditProduct !: Iproduct;
  @Input() editStateId !: string;
  constructor(private ShowMessageService: ShowMessageService) { }

  ngOnInit(): void {
  }

  getNewProduct(newProduct: Iproduct) {
    this.productArr.push(newProduct);
    this.ShowMessageService.showSuccessMessage('Product Added successfully.');
  }

  getDeleteId(deleteId: string) {
    let getIndex = this.productArr.findIndex(p => p.id === deleteId);
    if (getIndex !== -1) {
      this.productArr.splice(getIndex, 1);
      this.ShowMessageService.showSuccessMessage('Product Deleted Successfully.')
    }
  }

  getEditProduct(editProduct: Iproduct) {
    this.editStateId = editProduct.id;
    this.sendEditProduct = editProduct;
  }

  getUpdatedProduct(updatedProduct: Iproduct) {
    let getIndex = this.productArr.findIndex(p => p.id === updatedProduct.id);
    if (getIndex !== -1) {
      this.productArr[getIndex] = updatedProduct;
      this.editStateId = '';
      this.ShowMessageService.showSuccessMessage('Product Updated Successfully.');
    }
  }


}
