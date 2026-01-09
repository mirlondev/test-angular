import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor() {
  }
  products = [{'name':'product1','price':100,'quantity':10,'category':'category1'},

      {'name':'product2','price':200,'quantity':20,'category':'category2'},

      {'name':'product3','price':300,'quantity':30,'category':'category3'},
    ]

  public  getProducts() {
    return this.products;
  }
  public  addProduct(product:any) {
    this.products.push(product);
  }
  public deleteProduct(product:any) {
    this.products.splice(this.products.indexOf(product),1);
  }

}
