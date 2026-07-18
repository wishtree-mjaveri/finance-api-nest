import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TransactionEntity } from './transaction.entity/transaction.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(TransactionEntity)
    private transactionRepository: Repository<TransactionEntity>,
  ) {}
  findAll() {
    return this.transactionRepository.find();
  }

  create(data: Partial<TransactionEntity>) {
    const transaction = this.transactionRepository.create(data);
    return this.transactionRepository.save(transaction);
  }

  findOne(id: number) {
    const transaction = this.transactionRepository.findOne({ where: { id } });
    return transaction;
  }

  updateOne(id: number, data: Partial<TransactionEntity>) {
    const transaction = this.transactionRepository.update(id, data);
    return transaction;
  }
  removeOne(id: number) {
    const transaction = this.transactionRepository.delete(id);
    return transaction;
  }
}
