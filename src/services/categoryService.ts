import { searchCategories } from '../controllers/categoryController';
import Category from '../models/Category.model';

export const categoryService = {
    createCategory: async (name: string) => {
        try {
            const result = await Category.create({ name });
            return result;
        } catch (error) {
            console.error("Error creating category:", error);
        }
    },

    searchCategories: async (keyword: string) => {
        let categoriesRetrieved: any[] = [];    
        try {
            categoriesRetrieved = await Category.find({
                name: { 
                    $regex: keyword,
                    $options: 'i' 
                } 
            });
        } catch (error) {
            console.error("Error searching categories in database:", error);
        }    

        let categories = categoriesRetrieved.map(category => {
            return {
            id: category._id.toString(),
            name: category.name,
            };
        })
        
        return categories;
    }
}