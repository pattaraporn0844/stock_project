import * as Joi from "joi"
import { CreateRestockDto } from "./create-restock.dto"

export const restockSchema : Joi.StrictSchemaMap<CreateRestockDto> = {
    
    quantity: Joi.number().integer().min(0).required().messages({
        'number.base': 'quantity must be a number.',
        'number.integer': 'quantity must be integer.',
        'number.min': 'quantity must be greater than or equal to {#limit}.',
        'number.empty': 'quantity is not allowed to be empty.',
        'number.any': 'quantity is required.'
    }),

    productId: Joi.string().uuid().required().messages({
        'string.base': 'productId must be a string',
        'string.guid': 'productId is must be type uuid',
        'string.empty': 'productId is not allowed to be empty',
        'string.any': 'ProductId is required'
    }),

    stockId: Joi.string().uuid().required().messages({
        'string.base': 'stockId must be a string',
        'string.guid': 'stockId is must be type uuid ',
        'string.empty': 'stockId is not allowed to be empty',
        'string.any': 'stockId is required'
    })
};

export const restockValidation = Joi.object<CreateRestockDto>(restockSchema);


