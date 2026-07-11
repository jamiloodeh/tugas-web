import { Request, Response } from 'express';
import { prisma } from '../config/db';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        images: true,
      },
    });
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: true,
        variants: true,
      },
    });

    if (!product) {
      res.status(404).json({ success: false, message: 'Product not found' });
      return;
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId, name, slug, description, price, stock, sku, images, variants } = req.body;

    const existingSlug = await prisma.product.findUnique({ where: { slug } });
    if (existingSlug) {
      res.status(400).json({ success: false, message: 'Product slug already exists' });
      return;
    }

    const existingSku = await prisma.product.findUnique({ where: { sku } });
    if (existingSku) {
      res.status(400).json({ success: false, message: 'Product SKU already exists' });
      return;
    }

    const product = await prisma.product.create({
      data: {
        categoryId,
        name,
        slug,
        description,
        price,
        stock,
        sku,
        images: images ? {
          create: images.map((url: string, idx: number) => ({
            url,
            isMain: idx === 0
          }))
        } : undefined,
        variants: variants ? {
          create: variants.map((v: any) => ({
            color: v.color,
            size: v.size,
            stock: v.stock || 0
          }))
        } : undefined
      },
      include: {
        images: true,
        variants: true,
        category: true
      }
    });

    res.status(201).json({ success: true, data: product, message: 'Product created successfully' });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    await prisma.product.delete({
      where: { id }
    });

    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
