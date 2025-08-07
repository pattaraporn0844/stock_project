import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSellDto } from './dto/create-sell.dto';
import { UpdateSellDto } from './dto/update-sell.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SellRepository } from './sells.repository';
import { StockRepository } from 'src/stocks/stocks.repository';
import { Sell } from './entities/sell.entity';
import { ProductRepository } from 'src/products/products.repository';

@Injectable()
export class SellsService {
  constructor(
    @InjectRepository(SellRepository)
    private readonly sellRepository: SellRepository,
    @InjectRepository(StockRepository)
    private readonly stockRepository: StockRepository,
    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
  ) {}

  async create(createSellDto: CreateSellDto) {
    const sell = this.sellRepository.create(createSellDto);
    // update in stock
    await this.stockRepository.updateBySell(
      createSellDto.stockId,
      createSellDto.quantity,
    );
    // get sellPrice from stock
    const stock = await this.stockRepository.findOne({
      where: { id: createSellDto.stockId },
    });
    sell.sellPrice = stock.sellPrice;
    return await this.sellRepository.save(sell);
  }

  async findAll() {
    return await this.sellRepository.findAllSortedByDate();
  }

  async findOne(id: string) {
    const sell = await this.sellRepository.findOne({
      where: { id },
      relations: [],
    });
    if (!sell) {
      throw new NotFoundException();
    }
    return sell
  }

  /*
  update(id: string, updateSellDto: UpdateSellDto) {
    return `This action updates a #${id} sell`;
  }

  remove(id: string) {
    return `This action removes a #${id} sell`;
  }
  */

  async formatSellsData(sells: Sell[]) {
    const formattedSells = await Promise.all(
      sells.map(async (sell) => {
        const productlist = await this.findProductList(
          sell.productId,
          sell.quantity,
          sell.sellPrice,
          sell.date,
        );
        return {
          sell: {
            id: sell.id,
            stock: {
              id: sell.stockId,
              products: productlist,
            },
          },  
        };
      }),
    );
    return formattedSells;
  }

  async findProductList(
    id: string,
    quantity: number,
    sellPrice: number,
    date: Date,
  ) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    return {
      id: product.id,
      name: product.name,
      quantity: quantity,
      sellPrice: sellPrice,
      date: date,
    };
  }
}
