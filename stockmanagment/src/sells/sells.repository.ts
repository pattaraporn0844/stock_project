import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Sell } from './entities/sell.entity';

@Injectable()
export class SellRepository extends Repository<Sell> {
  constructor(private _dataSource: DataSource) {
    super(Sell, _dataSource.createEntityManager());
  }

  async findAllSortedByDate() {
    return this.createQueryBuilder('sell')
      .orderBy('sell.date', 'DESC')
      .getMany();
  }
}
