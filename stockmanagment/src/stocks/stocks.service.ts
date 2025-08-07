import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { StockRepository } from './stocks.repository';
import { ProductRepository } from 'src/products/products.repository';
import { Stock } from './entities/stock.entity';
import { RestockRepository } from 'src/restocks/restocks.repository';
import { SellRepository } from 'src/sells/sells.repository';

@Injectable()
export class StocksService {
  constructor(
    @InjectRepository(StockRepository)
    private readonly stockRepository: StockRepository,
    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
    @InjectRepository(RestockRepository)
    private readonly restockRepository: RestockRepository,
    @InjectRepository(SellRepository)
    private readonly sellRepository: SellRepository,
  ) {}

  async create(createStockDto: CreateStockDto) {
    // check if product is in stock if yes suggest to make a patch instead
    const isDuplicated = await this.stockRepository.isDuplicated(
      createStockDto.productId,
    );
    if (isDuplicated) {
      throw new BadRequestException(
        'Product already in stock please update instead.',
      );
    }
    const stock = this.stockRepository.create(createStockDto);
    stock.deleteDate = null;
    return await this.stockRepository.save(stock);
  }

  async findAll() {
    return await this.stockRepository.findAvailable();
  }

  async findOne(id: string) {
    const stock = await this.stockRepository.findOne({
      where: { id },
      relations: [],
    });
    if (!stock) {
      throw new NotFoundException();
    }
    return stock;
  }

  async update(id: string, updateStockDto: UpdateStockDto) {
    const stock = await this.findOne(id);
    if (!stock) {
      throw new NotFoundException();
    }
    // Update properties selectively
    if (updateStockDto.totalBoughtQuantity !== undefined) {
      stock.totalBoughtQuantity += updateStockDto.totalBoughtQuantity;
      delete updateStockDto.totalBoughtQuantity;
    }
    if (updateStockDto.totalSellQuantity !== undefined) {
      stock.totalSellQuantity += updateStockDto.totalSellQuantity;
      delete updateStockDto.totalSellQuantity;
    }
    if (updateStockDto.totalCost !== undefined) {
      stock.totalCost += updateStockDto.totalCost;
      delete updateStockDto.totalCost;
    }
    if (updateStockDto.totalSell !== undefined) {
      stock.totalSell += updateStockDto.totalSell;
      delete updateStockDto.totalSell;
    }
    // update other information not mentioned
    Object.assign(stock, updateStockDto);
    return await this.stockRepository.save(stock);
  }

  async remove(id: string) {
    const stock = await this.findOne(id);
    if (!stock) {
      throw new NotFoundException();
    }
    // update  stock table here
    stock.deleteDate = new Date();
    stock.isDelete = true;
    return await this.stockRepository.save(stock);
  }

  async formatStocksData(stocks: Stock[]) {
    const formattedStocks = await Promise.all(
      stocks.map(async (stock) => {
        const productlist = await this.findProductList(stock.id);
        return {
          stock: {
            id: stock.id,
            products: productlist,
          },
        };
      }),
    );
    return formattedStocks;
  }

  async findProductList(id: string) {
    const stock = await this.stockRepository.findOne({
      where: { id },
    });
    const productName = await this.findProductName(stock.productId);
    return {
      id: stock.productId,
      name: productName,
      inStock: stock.inStock,
      sellPrice: stock.sellPrice,
      totalBoughtQuantity: stock.totalBoughtQuantity,
      totalSellQuantity: stock.totalSellQuantity,
      totalCost: stock.totalCost,
      totalSell: stock.totalSell,
      totalProfit: stock.totalProfit,
    };
  }

  async findProductName(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    return product.name;
  }

  async findByProductId(productId: string) {
    const stock = await this.stockRepository.findOne({
      where: { productId },
    });
    if (!stock) {
      throw new NotFoundException();
    }
    return stock;
  }

  async formatStocksDataWithCost(stocks: Stock[]) {
    const formattedStocks = await Promise.all(
      stocks.map(async (stock) => {
        const productlist = await this.findProductList(stock.id);
        const product = await this.productRepository.findOne({
          where: { id: stock.productId },
        });
        return {
          id: stock.id,
          productId:product.id,
          name: productlist.name,
          cost: product.cost,
          inStock: productlist.inStock,
        };
      }),
    );
    return formattedStocks;
  }
}
