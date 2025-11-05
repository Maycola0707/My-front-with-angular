import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgClass],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

  name = signal('');
  quantity = signal(0);
  price = signal(0);
  description = signal('');

  isNameValid = computed(() => this.name().trim().length > 3);
  isQuantityValid = computed(() => this.quantity() > 0);
  isPriceValid = computed(() => this.price() > 0);

  saveProduct() {
    if (this.isNameValid() && this.isQuantityValid() && this.isPriceValid()) {
    }
}
}
