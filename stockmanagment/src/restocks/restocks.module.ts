import { Module } from '@nestjs/common';
import { RestocksService } from './restocks.service';
import { RestocksController } from './restocks.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RestockRepository } from './restocks.repository';
import { StockRepository } from 'src/stocks/stocks.repository';
import { ProductRepository } from 'src/products/products.repository';

@Module({
  imports: [TypeOrmModule.forFeature()],
  controllers: [RestocksController],
  providers: [RestocksService, RestockRepository, StockRepository, ProductRepository],
})
export class RestocksModule {}
