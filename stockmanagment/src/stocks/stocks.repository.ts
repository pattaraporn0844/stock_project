import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Stock } from './entities/stock.entity';
import { Product } from 'src/products/entities/product.entity';

@Injectable()
export class StockRepository extends Repository<Stock> {
  constructor(private _dataSource: DataSource) {
    super(Stock, _dataSource.createEntityManager());
  }

  async updateBySell(stockId: string, quantity: number) {
    const stock = await this.findOne({
      where: { id: stockId },
    });
    if (!stock) {
      throw new NotFoundException();
    }
    // update sell details
    stock.totalSellQuantity += quantity;
    const newSell = quantity * stock.sellPrice;
    stock.totalSell += newSell;
    stock.inStock -= quantity;
    // update profit
    stock.totalProfit = stock.totalSell - stock.totalCost;
    return await this.save(stock);
  }

  async updateByRestock(stockId: string, quantity: number, product: Product) {
    const stock = await this.findOne({
      where: { id: stockId },
    });
    if (!stock) {
      throw new NotFoundException();
    }
    // update restock details
    stock.totalBoughtQuantity += quantity;
    const newCost = quantity * product.cost;
    stock.totalCost += newCost;
    stock.inStock += quantity;
    // update profit
    stock.totalProfit = stock.totalSell - stock.totalCost;
    return await this.save(stock);
  }

  async isDuplicated(productId: string) {
    const stockDuplicatedQuery = await this.createQueryBuilder('stock')
      .innerJoin('stock.product', 'product', 'product.id = :productId', {
        productId: productId,
      })
      .getExists();
    return stockDuplicatedQuery;
  }

  async findAvailable() {
    const stockQuery = this.createQueryBuilder('stock');
    const stocks = await stockQuery
      .innerJoinAndSelect('stock.product', 'product')
      .where('stock.isDelete = :stockIsDelete', { stockIsDelete: false })
      .orderBy('stock.createdAt', 'DESC')
      .getMany();

    return stocks;
  }
}
