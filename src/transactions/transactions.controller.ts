import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from 'src/auth/jwt.guard/jwt.guard';
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly TransactionService: TransactionsService) {}
  @Get()
  getTransactions() {
    return this.TransactionService.findAll();
  }

  @Get(':id')
  getOneTransactions(@Param('id') id: string) {
    return this.TransactionService.findOne(Number(id));
  }

  @Post()
  postTransaction(@Body() payload: any) {
    return this.TransactionService.create(payload);
  }

  @Put(':id')
  updateTransaction(@Param('id') id: string, @Body() payload: any) {
    return this.TransactionService.updateOne(Number(id), payload);
  }

  @Delete(':id')
  deleteTransaction(@Param('id') id: string) {
    return this.TransactionService.removeOne(Number(id));
  }
}
