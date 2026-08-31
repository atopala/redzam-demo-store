import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ProductCard } from '@react-shop/design-system';

const meta = {
  title: 'Organisms/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    image: '/products/headphones-1.jpg',
    title: 'Premium Wireless Headphones',
    price: 299.99,
    rating: 4.5,
    reviewCount: 128,
    onAddToCart: () => console.log('Add to cart clicked'),
  },
};

export const WithDiscount: Story = {
  args: {
    image: '/products/chair-1.jpg',
    title: 'Ergonomic Office Chair',
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviewCount: 64,
    badge: 'Sale',
    onAddToCart: () => console.log('Add to cart clicked'),
  },
};

export const WithBadge: Story = {
  args: {
    image: '/products/tshirt-1.jpg',
    title: 'Classic Cotton T-Shirt',
    price: 199.99,
    rating: 4.2,
    badge: 'New',
    onAddToCart: () => console.log('Add to cart clicked'),
  },
};

export const NoRating: Story = {
  args: {
    image: '/products/shoes-1.jpg',
    title: 'Running Shoes',
    price: 129.99,
    onAddToCart: () => console.log('Add to cart clicked'),
  },
};

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard
        image="/products/headphones-1.jpg"
        title="Premium Headphones"
        price={299.99}
        rating={4.5}
        reviewCount={128}
        onAddToCart={() => {}}
      />
      <ProductCard
        image="/products/chair-1.jpg"
        title="Ergonomic Office Chair"
        price={149.99}
        originalPrice={199.99}
        rating={4.8}
        reviewCount={64}
        badge="Sale"
        onAddToCart={() => {}}
      />
      <ProductCard
        image="/products/tshirt-1.jpg"
        title="Classic Cotton T-Shirt"
        price={199.99}
        rating={4.2}
        onAddToCart={() => {}}
      />
    </div>
  ),
};
