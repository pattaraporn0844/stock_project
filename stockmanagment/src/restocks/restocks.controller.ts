import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RestocksService } from './restocks.service';
import { CreateRestockDto } from './dto/create-restock.dto';
import { UpdateRestockDto } from './dto/update-restock.dto';
import { JoiValidationPipe } from 'src/pipe/joi-validator-pipe';
import { restockValidation } from './dto/validate-restock.dto';

@Controller('restocks')
export class RestocksController {
  constructor(private readonly restocksService: RestocksService) {}

  @Post()
  async create(
    @Body(new JoiValidationPipe(restockValidation)) createRestockDto: CreateRestockDto,
  ) {
    await this.restocksService.create(createRestockDto);
    return {
      status: 200,
      message: 'Restocking was successfully.',
    };
  }

  @Get()
  async findAll() {
    const restocks = await this.restocksService.findAll();
    const formattedRestocks =
      await this.restocksService.formatRestocksData(restocks);
    return {
      status: 200,
      data: formattedRestocks,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const restock = await this.restocksService.findOne(id);
    const formatRestock = await this.restocksService.findProductList(
      restock.productId,
      restock.quantity,
      restock.boughtPrice,
      restock.date
    );
    return {
      status: 200,
      data: {
        product: formatRestock,
        stock: {
          id: restock.stockId,
        }
      }  
    };
  }
  /*
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRestockDto: UpdateRestockDto) {
    return this.restocksService.update(+id, updateRestockDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.restocksService.remove(+id);
  }*/
}
