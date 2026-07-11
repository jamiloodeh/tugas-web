export interface ProductResponseDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  sku: string;
  categoryId: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  images?: {
    id: string;
    url: string;
    isMain: boolean;
  }[];
  variants?: {
    id: string;
    color: string | null;
    size: string | null;
    stock: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductListResponseDto {
  products: ProductResponseDto[];
}
