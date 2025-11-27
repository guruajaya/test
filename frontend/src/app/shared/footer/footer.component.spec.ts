import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have 5 footer sections', () => {
    expect(component.footerItems.length).toBe(5);
  });

  it('should contain "Subscribe" section with correct item', () => {
    const subscribeSection = component.footerItems.find(item => item.title === 'Subscribe');
    expect(subscribeSection).toBeDefined();
    expect(subscribeSection?.items[0]).toContain('Get 10% off your first order');
  });

  it('should contain "Support" section with contact info', () => {
    const supportSection = component.footerItems.find(item => item.title === 'Support');
    expect(supportSection).toBeDefined();
    expect(supportSection?.items).toContain('examplegmail.com');
    expect(supportSection?.items).toContain('+88015-88888-9999');
  });

  it('should contain "Account" section with expected items', () => {
    const accountSection = component.footerItems.find(item => item.title === 'Account');
    expect(accountSection?.items).toEqual(['My Account', 'Cart', 'Wishlist']);
  });
});