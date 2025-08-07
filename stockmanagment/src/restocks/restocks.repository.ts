import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Restock } from './entities/restock.entity';
import { date } from 'joi';

@Injectable()
export class RestockRepository extends Repository<Restock> {
  constructor(private _dataSource: DataSource) {
    super(Restock, _dataSource.createEntityManager());
  }

  async findAllSortedByDate() {
    return this.createQueryBuilder('restock')
      .orderBy('restock.date', 'DESC')
      .getMany();
  }
}
