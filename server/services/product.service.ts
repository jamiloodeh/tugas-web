import { Prisma } from '@prisma/client';
import { productRepository } from '../repositories/product.repository';
import { CreateProductRequestDto, UpdateProductRequestDto, SearchProductRequestDto } from '../dto/request/product.request.dto';
import { ProductResponseDto } from '../dto/response/product.response.dto';
import { AppError } from '../utils/error.util';
import { ProductWithDetails } from '../interfaces/product.repository.interface';

export class ProductService {
  async getProducts(query: SearchProductRequestDto): Promise<{ products: ProductResponseDto[], meta: any }> {
    const page = parseInt(query.page || '1', 10);
    const limit = parseInt(query.limit || '50', 10);
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};

    if (query.search) {
      where.OR = [
        { name: { contains: query.search } }, // Note: Prisma SQLite default doesn't support insensitive search via options but handles it generally based on collation
        { description: { contains: query.search } },
      ];
    }

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput = {};
    if (query.sortBy) {
      orderBy[query.sortBy as keyof Prisma.ProductOrderByWithRelationInput] = query.sortOrder === 'desc' ? 'desc' : 'asc';
    } else {
      orderBy.createdAt = 'desc';
    }

    const [products, totalItems] = await Promise.all([
      productRepository.findMany({
        where,
        skip,
        take: limit,
        orderBy,
      }),
      productRepository.count({ where }),
    ]);

    return {
      products: products.map(this.mapToDto),
      meta: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit),
      },
    };
  }

  async getProductBySlug(slug: string): Promise<ProductResponseDto> {
    const product = await productRepository.findBySlug(slug);
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    return this.mapToDto(product);
  }

  async createProduct(data: CreateProductRequestDto): Promise<ProductResponseDto> {
    const existingSlug = await productRepository.findBySlug(data.slug);
    if (existingSlug) {
      throw new AppError('Product slug already exists', 400);
    }

    const existingSku = await productRepository.findBySku(data.sku);
    if (existingSku) {
      throw new AppError('Product SKU already exists', 400);
    }

    const product = await productRepository.create({
      name: data.name,
      slug: data.slug,
      description: data.description,
      price: data.price,
      stock: data.stock,
      sku: data.sku,
      category: { connect: { id: data.categoryId } },
      images: data.images?.length ? {
        create: data.images.map((url, idx) => ({
          url,
          isMain: idx === 0,
        })),
      } : undefined,
      variants: data.variants?.length ? {
        create: data.variants.map(v => ({
          color: v.color,
          size: v.size,
          stock: v.stock,
        })),
      } : undefined,
    });

    return this.mapToDto(product);
  }

  // Update product omitted for now unless needed, sticking to what existed. Wait, let me add a stub or implement it fully if it's there. 
  // Let me check if updateProduct was in productController.ts. No, it wasn't. Just getProducts, getProductBySlug, createProduct, deleteProduct.
  
  async deleteProduct(id: string): Promise<void> {
    const product = await productRepository.findById(id);
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    const hasOrderItems = await productRepository.hasOrderItems(id);
    if (hasOrderItems) {
      throw new AppError('Cannot delete product because it has associated orders', 400);
    }

    await productRepository.delete(id);
  }

  private mapToDto(product: ProductWithDetails): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      stock: product.stock,
      sku: product.sku,
      categoryId: product.categoryId,
      category: product.category,
      images: product.images,
      variants: product.variants,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }
}

export const productService = new ProductService();
