import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccordianComponent } from './accordian.component';

describe('AccordianComponent - toggleAcoodian', () => {
  let component: AccordianComponent;
  let fixture: ComponentFixture<AccordianComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: []
    }).compileComponents();

    fixture = TestBed.createComponent(AccordianComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should toggle activeIndex for "Woman\'s Fashion"', () => {
    const item = { title: "Woman's Fashion", content: "Content" };
    component.toggleAcoodian(item);
    expect(component.activeIndex).toEqual(item);   
    component.toggleAcoodian(item);
    expect(component.activeIndex).toBeNull();
  }); 

  it('should not toggle activeIndex for other titles', () => {
    const item = { title: "Home & Lifestyle", content: "Content" };
    component.toggleAcoodian(item);
    expect(component.activeIndex).toBeNull();
  });

  it('should switch activeIndex between allowed items', () => {
    const item1 = { title: "Woman's Fashion", content: "Content" };
    const item2 = { title: "Men's Fashion", content: "Content" };

    component.toggleAcoodian(item1);
    expect(component.activeIndex).toEqual(item1);

    component.toggleAcoodian(item2);
    expect(component.activeIndex).toEqual(item2);
  });
});