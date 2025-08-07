import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JoiValidationPipe } from 'src/pipe/joi-validator-pipe';
import {
  productUpdateValidation,
  productValidation,
} from './dto/validate-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(
    @Body(new JoiValidationPipe(productValidation))
    createProductDto: CreateProductDto,
  ) {
    // if validation passes
    await this.productsService.create(createProductDto);
    return {
      status: 200,
      message: 'Product created successfully.',
    };
  }

  @Get()
  async findAll() {
    const products = await this.productsService.findAll();
    const formattedProducts =
      await this.productsService.formatProductsData(products);
    return {
      status: 200,
      data: formattedProducts,
    };
  }

  @Get('name/:name')
  async findByName(@Param('name') name: string) {
    const products = await this.productsService.findByName(name);
    return {
      status: 200,
      productId: products.id,
    };
  }

  @Get('name&price')
  async findAllWithPrice() {
    const products = await this.productsService.findAllAvailable();
    const formattedProducts =
    await this.productsService.formatProductsDataPrice(products);
    return {
      status: 200,
      data: formattedProducts,
    };
  }
  
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const product = await this.productsService.findOne(id);
    return {
      status: 200,
      data: product,
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(new JoiValidationPipe(productUpdateValidation))
    updateProductDto: UpdateProductDto,
  ) {
    // if validation pass
    await this.productsService.update(id, updateProductDto);
    return {
      status: 200,
      message: 'Product updated successfully.',
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.productsService.remove(id);
    return {
      status: 200,
      message: 'Product removed successfully.',
    };
  }
}
