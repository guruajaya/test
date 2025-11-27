import { Component } from '@angular/core';

@Component({
  selector: 'app-accordian',
  imports: [],
  templateUrl: './accordian.component.html',
  styleUrl: './accordian.component.css'
})
export class AccordianComponent {

  accordionItems = [
    { title: "Woman's Fashion", content: "Woman's Fashion content" },
    { title: "Men's Fashion", content: "Men's Fashion content" },
    { title: "Home & Lifestyle", content: "Home & Lifestyle content" },
    { title: "Sports & Outdoor", content: "Sports & Outdoor content" },
    { title: "Baby's & Toys", content: "Baby's & Toys content" },
    { title: "Groceries & Pets", content: "Groceries & Pets content" },
    { title: "Health & Beauty", content: "Health & Beauty content" },
  ]

  activeIndex: any = null;

  toggleAcoodian(item: any) {
    if (item.title == "Woman's Fashion" || item.title == "Men's Fashion") {
      this.activeIndex = this.activeIndex === item ? null : item;
    }
  }
}
