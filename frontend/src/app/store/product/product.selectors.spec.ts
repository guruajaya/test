import * as fromSelectors from './product.selectors';
import { ProductState } from './product.reducer';
import { Products } from '../../core/models/products.model';

describe('Product Selectors', () => {
  const mockProducts: Products[] = [
    { id: 1, title: 'Phone', price: 100,description:'test description', category: 'Mobiles', image: 'image.jpg', rating: { rate: 4.5, count: 10 } },
    { id: 2, title: 'cloth', price: 100,description:'test description', category: 'Electronics', image: 'image.jpg', rating: { rate: 4.5, count: 10 } },
  ];

  const mockState: ProductState = {
    Products: mockProducts,
    error: 'Failed to load products'
  };

  it('should select all products', () => {
    const result = fromSelectors.selectAllProducts.projector(mockState);
    expect(result).toEqual(mockProducts);
  });

  it('should select product error', () => {
    const result = fromSelectors.selectProductError.projector(mockState);
    expect(result).toBe('Failed to load products');
  });
});