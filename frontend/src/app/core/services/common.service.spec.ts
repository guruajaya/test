import { TestBed } from '@angular/core/testing';
import { CommonService } from './common.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Products } from '../models/products.model';

describe('CommonService', () => {
  let service: CommonService;
  let httpMock: HttpTestingController;

  const mockUser = { name: 'Ajaya', email: 'ajaya@example.com' };
  const mockProducts: Products[] = [
    { id: 1, title: 'Product A', price: 100, description: 'Description A', category: 'Category A', image: 'imageA.jpg', rating: { rate: 4.5, count: 10 }} ,
    { id: 1, title: 'Product A', price: 100, description: 'Description A', category: 'Category A', image: 'imageA.jpg', rating: { rate: 4.5, count: 10 }} ,
  ];

  beforeEach(() => {
    localStorage.setItem('loggedUser', JSON.stringify(mockUser));

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CommonService]
    });

    service = TestBed.inject(CommonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize user from localStorage', (done) => {
    service.user$.subscribe(user => {
      expect(user).toEqual(mockUser);
      done();
    });
  });

  it('should set user correctly', (done) => {
    const newUser = { name: 'New User' };
    service.setUser(newUser);

    service.user$.subscribe(user => {
      expect(user).toEqual(newUser);
      done();
    });
  });

  it('should clear user correctly', (done) => {
    service.clearUser();

    service.user$.subscribe(user => {
      expect(user).toBeNull();
      done();
    });
  });

  it('should fetch products via HTTP GET', () => {
    service.getProducts().subscribe(products => {
      expect(products.length).toBe(2);
      expect(products).toEqual(mockProducts);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });
});