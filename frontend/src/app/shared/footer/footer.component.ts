import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  footerItems = [
  {
    title: 'Subscribe',
    items: ['Get 10% off your first order']
  },
  {
    title: 'Support',
    items: [
      '111 Bijoy sarani, Dhaka,',
      'DH 1515, Bangladesh',
      'examplegmail.com',
      '+88015-88888-9999'
    ]
  },
  {
    title: 'Account',
    items: ['My Account', 'Cart', 'Wishlist']
  },
  {
    title: 'Quick Link',
    items: ['Privacy Policy', 'FAQ', 'Contact']
  },
  {
    title: 'Download Appk',
    items: ['Save $3 with App New User Only']
  }
];


}
