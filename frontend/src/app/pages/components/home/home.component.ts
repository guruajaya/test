import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CardComponent } from '../../../shared/card/card.component';
import { NewarrivalComponent } from '../../../shared/newarrival/newarrival.component';
import { Products } from '../../../core/models/products.model';
import { selectAllProducts } from '../../../store/product/product.selectors';
import { SearchService } from '../../../core/services/search.service';
import { AccordianComponent } from '../../../shared/accordian/accordian.component';
import *as ProductActions from '../../../store/product/product.action';
import *as ProductSelector from '../../../store/product/product.selectors';
import { CommonService } from '../../../core/services/common.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavComponent } from '../../../shared/nav/nav.component';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterModule, CardComponent, NewarrivalComponent, AccordianComponent, CommonModule, NavComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  title = 'demo';
  items: Products[] = [];
  exploreProducts: Products[] = []
  currentDate = new Date();
  timesUnit: { lable: string, value: number | string }[] = [];
  index = this.currentDate.getDay() + 1;
  searchList: string = "";

  categoriesItem = [
    { icon: "fa-mobile", label: "Mobiles" },
    { icon: "fa-laptop", label: "Laptops" },
    { icon: "fa-headphones", label: "Headphones" },
    { icon: "fa-camera", label: "Camera" },
    { icon: "fa-clock", label: "SmartWatch" },
    { icon: "fa-gamepad", label: "Gaming" }
  ];
  products$: Observable<Products[]>;

  constructor(private searchService: SearchService, private store: Store<{ Products: Products[] }>) {
    this.products$ = this.store.select(selectAllProducts);
    this.store.dispatch(ProductActions.loadProducts());
    this.products$=this.store.select(ProductSelector.selectAllProducts)
  }

  ngOnInit(): void {
    this.products$.subscribe(data => {
 this.items=data;
 this.exploreProducts=data;
});
// this.commonService.getProducts().subscribe((data:Products[])=>{
//   console.log(data, 'api service')

// })

    this.updateTimeUnits();
    this.searchService.searchItems$.subscribe((data: string) => {
      this.searchList = data;
      this.searchItem();
    })

    this.getproductList()
    if (this.searchList == undefined || this.searchList == null) {
      this.getproductList()
    }

    setInterval(() => {
      this.currentDate = new Date();
      this.updateTimeUnits();
    }, 1000);

  }
  getproductList() {
    this.store.select(selectAllProducts).subscribe((data) => {
      this.items = data;
      this.exploreProducts = data;
    });
  }

  updateTimeUnits() {
    this.timesUnit = [
      { lable: "Days", value: "0" + (this.index) },
      { lable: "Hours", value: this.currentDate.getHours() },
      { lable: "Minutes", value: this.currentDate.getMinutes() },
      { lable: "Seconds", value: this.currentDate.getSeconds() }
    ];
  }

  searchItem() {
    if (!this.searchList) {
      this.exploreProducts = this.items
    }
    else {
      this.exploreProducts = this.items.filter(item =>
        item.category.toLowerCase() === this.searchList.toLowerCase()
      );
    }
  }

}
