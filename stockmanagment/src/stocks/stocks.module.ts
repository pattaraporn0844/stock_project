import { Module } from '@nestjs/common';
import { StocksService } from './stocks.service';
import { StocksController } from './stocks.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockRepository } from './stocks.repository';
import { ProductRepository } from 'src/products/products.repository';
import { RestockRepository } from 'src/restocks/restocks.repository';
import { SellRepository } from 'src/sells/sells.repository';

@Module({
  imports: [TypeOrmModule.forFeature()],
  controllers: [StocksController],
  providers: [StocksService, StockRepository, ProductRepository, RestockRepository, SellRepository],
})
export class StocksModule {}
