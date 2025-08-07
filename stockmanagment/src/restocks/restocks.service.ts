import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRestockDto } from './dto/create-restock.dto';
import { UpdateRestockDto } from './dto/update-restock.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { RestockRepository } from './restocks.repository';
import { StockRepository } from 'src/stocks/stocks.repository';
import { ProductRepository } from 'src/products/products.repository';
import { Restock } from './entities/restock.entity';

@Injectable()
export class RestocksService {
  constructor(
    @InjectRepository(RestockRepository)
    private readonly restockRepository: RestockRepository,
    @InjectRepository(StockRepository)
    private readonly stockRepository: StockRepository,
    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
  ) {}

  async create(createRestockDto: CreateRestockDto) {
    const restock = this.restockRepository.create(createRestockDto);
    // get cost from product
    const product = await this.productRepository.findOne({
      where: { id: createRestockDto.productId },
    });
    restock.boughtPrice = product.cost;
    // update in stock
    await this.stockRepository.updateByRestock(
      createRestockDto.stockId,
      createRestockDto.quantity,
      product,
    );
    return await this.restockRepository.save(restock);
  }

  async findAll() {
    return await this.restockRepository.findAllSortedByDate();
  }

  async findOne(id: string) {
    const restock = await this.restockRepository.findOne({
      where: { id },
      relations: [],
    });
    if (!restock) {
      throw new NotFoundException();
    }
    return restock
  }

  /*
  update(id: number, updateRestockDto: UpdateRestockDto) {
    return `This action updates a #${id} restock`;
  }

  remove(id: number) {
    return `This action removes a #${id} restock`;
  }
  */

  async formatRestocksData(restocks: Restock[]) {
    const formattedRestocks = await Promise.all(
      restocks.map(async (restock) => {
        const productlist = await this.findProductList(
          restock.productId,
          restock.quantity,
          restock.boughtPrice,
          restock.date,
        );
        return {
          restock: {
            id: restock.id,
            stock: {
              id: restock.stockId,
              products: productlist,
            },
          },  
        };
      }),
    );
    return formattedRestocks;
  }

  async findProductList(
    id: string,
    quantity: number,
    boughtPrice: number,
    date: Date,
  ) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    return {
      id: product.id,
      name: product.name,
      quantity: quantity,
      boughtPrice: boughtPrice,
      date: date,
    };
  }
}
