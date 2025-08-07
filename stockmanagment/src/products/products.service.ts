import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductRepository } from './products.repository';
import { Product } from './entities/product.entity';
import { StockRepository } from 'src/stocks/stocks.repository';
import { RestockRepository } from 'src/restocks/restocks.repository';
import { SellRepository } from 'src/sells/sells.repository';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
    @InjectRepository(StockRepository)
    private readonly stockRepository: StockRepository,
    @InjectRepository(RestockRepository)
    private readonly restockRepository: RestockRepository,
    @InjectRepository(SellRepository)
    private readonly sellRepository: SellRepository,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.productRepository.create(createProductDto);
    product.deleteDate = null;
    return await this.productRepository.save(product);
  }

  async findAll() {
    return await this.productRepository.find({
      where: {isDelete: false},
    });
  }

  async findAllAvailable() {
    return await this.productRepository.findAvailable();
  }

  async findOne(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: [],
    });
    if (!product) {
      throw new NotFoundException();
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id);
    if (!product) {
      throw new NotFoundException();
    }
    Object.assign(product, updateProductDto);
    return await this.productRepository.save(product);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    if (!product) {
      throw new NotFoundException();
    }
    // update product table 
    product.isDelete = true;
    product.deleteDate = new Date();
    product.name = product.name+' is Deleted at '+product.deleteDate;
    return await this.productRepository.save(product);
  }

  async formatProductsData(products: Product[]) {
    const formattedProducts = await Promise.all(
      products.map(async (product) => {
        return {
          id: product.id,
          name: product.name,
          cost: product.cost,
        };
      }),
    );
    return formattedProducts;
  }

  async findByName(name: string) {
    const product = await this.productRepository.findOne({
      where: { name },
      relations: [],
    });
    if (!product) {
      throw new NotFoundException();
    }
    return product;
  }

  async formatProductsDataPrice(products: Product[]) {
    const formattedProducts = await Promise.all(
      products.map(async (product) => {
        const stock = await this.stockRepository.findOne({
          where: { productId: product.id },
        });
        let sellPrice = 0; // Default sell price in case stock is null or sellPrice is null
        if (stock && stock.sellPrice !== null) {
          sellPrice = stock.sellPrice;
        }
        return {
          id: product.id,
          name: product.name,
          sellPrice: sellPrice,
          inStock: stock.inStock,
          stockId: stock.id,
        };
      }),
    );
    return formattedProducts;
  }
}
