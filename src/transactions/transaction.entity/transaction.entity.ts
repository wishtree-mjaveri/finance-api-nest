import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class TransactionEntity {
  //  id
  @PrimaryGeneratedColumn()
  id: number;

  // amount
  @Column()
  amount: number;

  // description
  @Column()
  description: string;

  // type
  @Column()
  type: string;

  // createdAt
  @CreateDateColumn()
  createdAt: Date;
}
