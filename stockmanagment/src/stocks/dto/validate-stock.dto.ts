import * as Joi from 'joi';
import { CreateStockDto } from './create-stock.dto';
import { UpdateStockDto } from './update-stock.dto';

export const stockSchema: Joi.StrictSchemaMap<CreateStockDto> = {
    sellPrice: Joi.number().precision(2).min(0).required().messages({
        'number.base': 'sellPrice: must be a number.',
        'number.precision': 'sellPrice: must be a float (x.xx).',
        'number.min': 'sellPrice: must be at least {#limit}.',
        'any.required': 'sellPrice: is required.',
    }),
    productId: Joi.string().uuid().required().messages({
        'string.base': 'productId: must be a string.',
        'string.empty': 'productId: cannot be empty.',
        'string.guid': 'productId: must be type uuid.',
        'any.required': 'productId: is required.',
    }),
};

export const updateStockSchema: Joi.StrictSchemaMap<UpdateStockDto> = {
    inStock: Joi.number().integer().min(0).messages({
        'number.base': 'inStock: must be a number.',
        'number.integer': 'inStock: must be an integer.',
        'number.min': 'inStock: must be at least {#limit}.',
    }),
    sellPrice: Joi.number().precision(2).min(0).messages({
        'number.base': 'sellPrice: must be a number.',
        'number.precision': 'sellPrice: must be a float (x.xx).',
        'number.min': 'sellPrice: must be at least {#limit}.',
    }),
    productId: Joi.string().uuid().messages({
        'string.base': 'productId: must be a string.',
        'string.empty': 'productId: cannot be empty.',
        'string.guid': 'productId: must be type uuid.',
    }),
    totalBoughtQuantity: Joi.number().integer().min(0).messages({
        'number.base': 'totalBoughtQuantity: must be a number.',
        'number.integer': 'totalBoughtQuantity: must be an integer.',
        'number.min': 'totalBoughtQuantity: must be at least {#limit}.',
    }),
    totalSellQuantity: Joi.number().integer().min(0).messages({
        'number.base': 'totalSellQuantity: must be a number.',
        'number.integer': 'totalSellQuantity: must be an integer.',
        'number.min': 'totalSellQuantity: must be at least {#limit}.',
    }),
    totalCost: Joi.number().precision(2).min(0).messages({
        'number.base': 'totalCost: must be a number.',
        'number.precision': 'totalCost: must be a float (x.xx).',
        'number.min': 'totalCost: must be at least {#limit}.',
    }),
    totalSell: Joi.number().precision(2).min(0).messages({
        'number.base': 'totalSell: must be a number.',
        'number.precision': 'totalSell: must be a float (x.xx).',
        'number.min': 'totalSell: must be at least {#limit}.',
    }),
};

export const stockValidation = Joi.object<CreateStockDto>(stockSchema);
export const stockUpdateValidation = Joi.object<UpdateStockDto>(updateStockSchema);