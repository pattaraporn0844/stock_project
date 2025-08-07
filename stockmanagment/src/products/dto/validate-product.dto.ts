import * as Joi from 'joi';
import { CreateProductDto } from './create-product.dto';
import { UpdateProductDto } from './update-product.dto';

export const productSchema: Joi.StrictSchemaMap<CreateProductDto> = {
  name: Joi.string().required().messages({
    'string.base': 'name: must be a string',
    'string.empty': 'name: cannot be empty',
    'any.required': 'name: is required',
  }),
  cost: Joi.number().precision(2).min(0).required().messages({
    'number.base': 'cost: must be a number.',
    'number.precision': 'cost: must be a float (x.xx).',
    'number.min': 'cost: must be at least {#limit}.',
    'any.required': 'cost: is required.',
  }),
};

export const updateProductSchema: Joi.StrictSchemaMap<UpdateProductDto> = {
  name: Joi.string().messages({
    'string.base': 'name: must be a string',
    'string.empty': 'name: cannot be empty',
  }),
  cost: Joi.number().precision(2).min(0).messages({
    'number.base': 'cost: must be a number.',
    'number.precision': 'cost: must be a float (x.xx).',
    'number.min': 'cost: must be at least {#limit}.',
  }),
};

export const productValidation = Joi.object<CreateProductDto>(productSchema);
export const productUpdateValidation =
  Joi.object<UpdateProductDto>(updateProductSchema);
