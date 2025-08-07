import { Module } from '@nestjs/common';
import { SellsService } from './sells.service';
import { SellsController } from './sells.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SellRepository } from './sells.repository';
import { StockRepository } from 'src/stocks/stocks.repository';
import { ProductRepository } from 'src/products/products.repository';

@Module({
  imports: [TypeOrmModule.forFeature()],
  controllers: [SellsController],
  providers: [SellsService, SellRepository, StockRepository, ProductRepository],
})
export class SellsModule {}
