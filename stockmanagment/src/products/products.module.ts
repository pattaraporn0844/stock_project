import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductRepository } from './products.repository';
import { StockRepository } from 'src/stocks/stocks.repository';
import { RestockRepository } from 'src/restocks/restocks.repository';
import { SellRepository } from 'src/sells/sells.repository';

@Module({
  imports: [TypeOrmModule.forFeature()],
  controllers: [ProductsController],
  providers: [ProductsService, ProductRepository, StockRepository, RestockRepository, SellRepository],
})
export class ProductsModule {}
