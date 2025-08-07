import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductRepository extends Repository<Product> {
  constructor(private _dataSource: DataSource) {
    super(Product, _dataSource.createEntityManager());
  }

  async findAvailable() {
    const productQuery = this.createQueryBuilder('product');
    const products = await productQuery
      .innerJoinAndSelect('product.stocks', 'stock')
      .where('stock.isDelete = :stockIsDelete', { stockIsDelete: false })
      .andWhere('product.isDelete = :productIsDelete', {
        productIsDelete: false,
      })
      .orderBy('product.createdAt', 'DESC')
      .getMany();
    return products;
  }
}
