import { Request, Response } from 'express';
import Category from '../models/Category.model';
import { categoryService } from '../services/categoryService';

export const createCategory = async (req: Request & { userId?: string }, res: Response) => {
  const { name } = req.body;

  if (!name) return res.status(400).json({
    status: 400,
    message: 'Name required',
    data: {} 
  });

  const result = await categoryService.createCategory(name);
  
  return res.status(201).json({
    status: 201,
    message: 'New category created successfully',
    data: {
      category: result
    }
  });
};

export const listCategories = async (req: Request & { userId?: string }, res: Response) => {
  const categoriesRetrieved = await Category.find({}).sort({ name: 1 });
  let categories = categoriesRetrieved.map(category => {
    return {
      id: category._id.toString(),
      name: category.name,
    };
  })

  return res.json({
    status: 200,
    message: 'Categories fetched successfully',
    data: {
      categories: categories
    }
  });
}

export const searchCategories = async (req: Request & { userId?: string }, res: Response) => {
  const keyword = req.query.q || '';
  if (!keyword) {
    return res.status(400).json({
      status: 400,
      message: 'Keyword required',
      data: {}
    });
  }

  const categories = await categoryService.searchCategories(keyword.toString());

  return res.json({
    status: 200,
    message: 'Categories fetched successfully',
    data: {
      categories: categories
    }
  });
}
export const updateCategory = async (req: Request & { userId?: string }, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;
  const result = await Category.findOneAndUpdate(
    {_id: id },
    { name },
    { new: true }
  );

  if (!result) return res.status(404).json({
     message: 'Category not found'
  });
  return res.json({
    status: 200,
    message: 'Category updated successfully',
    data: {
      category: result
    }
  });
};

export const deleteCategory = async (req: Request & { userId?: string }, res: Response) => {
  const { id } = req.params;
  // const userId = req.userId!;
  // console.log(id, userId)
  const result = await Category.deleteOne({ _id: id});
  return res.json({
      status: 200,
      message: 'Category deleted',
      data: {
        category: result
      } 
    });
};
