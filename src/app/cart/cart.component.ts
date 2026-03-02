import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent {
  items;
  checkoutForm;

  constructor(
    private cartService: CartService,
    private formBuilder: FormBuilder
  ) {
    this.items = this.cartService.getItems();
    this.checkoutForm = this.formBuilder.group({
      name: '',
      address: '',
    });
  }
  onSubmit(customerData) {
    // оформление заказа
    console.warn('Курс Ваш!', customerData);

    this.items = this.cartService.clearCart();
    this.checkoutForm.reset();
  }
}
export class AppComponent implements OnInit, OnDestroy {
     
  constructor(){ console.log("constructor"); }
  ngOnInit() { console.log("onInit"); }
  ngOnDestroy() { console.log("onDestroy"); }
}