import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/product.service';
import { sendCreated, sendOK } from '../utils/response.util';

export const getProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { products, meta } = await productService.getProducts(req.query);
    sendOK(res, 'Products retrieved successfully', products, meta);
  } catch (error) {
    next(error);
  }
};

export const getProductBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { slug } = req.params;
    const data = await productService.getProductBySlug(slug);
    sendOK(res, 'Product retrieved successfully', data);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = await productService.createProduct(req.body);
    sendCreated(res, 'Product created successfully', data);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    await productService.deleteProduct(id);
    sendOK(res, 'Product deleted successfully');
  } catch (error) {
    next(error);
  }
};
