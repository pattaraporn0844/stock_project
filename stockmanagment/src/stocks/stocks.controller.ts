import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { StocksService } from './stocks.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { JoiValidationPipe } from 'src/pipe/joi-validator-pipe';
import {
  stockUpdateValidation,
  stockValidation,
} from './dto/validate-stock.dto';

@Controller('stocks')
export class StocksController {
  constructor(private readonly stocksService: StocksService) {}

  @Post()
  async create(
    @Body(new JoiValidationPipe(stockValidation))
    createStockDto: CreateStockDto,
  ) {
    // if validation pass
    await this.stocksService.create(createStockDto);
    return {
      status: 200,
      message: 'New Product added successfully.',
    };
  }

  @Get()
  async findAll() {
    const stocks = await this.stocksService.findAll();
    const formattedStocklist =
      await this.stocksService.formatStocksData(stocks);
    return {
      status: 200,
      data: formattedStocklist,
    };
  }

  @Get('productId/:id')
  async findByName(@Param('id') id: string) {
    const stock = await this.stocksService.findByProductId(id);
    return {
      status: 200,
      stockId: stock.id,
    };
  }

  @Get('name&cost&instock')
  async findAllWithCost() {
    const stocks = await this.stocksService.findAll();
    const formattedStocklist =
      await this.stocksService.formatStocksDataWithCost(stocks);
    return {
      status: 200,
      data: formattedStocklist,
    };
  }

  /*
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.stocksService.findOne(id);
  }*/

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(new JoiValidationPipe(stockUpdateValidation))
    updateStockDto: UpdateStockDto,
  ) {
    // if validation passes
    await this.stocksService.update(id, updateStockDto);
    return {
      status: 200,
      message: 'Product updated successfully.',
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.stocksService.remove(id);
    return {
      status: 200,
      message: 'Product removed successfully.',
    };
  }
}
