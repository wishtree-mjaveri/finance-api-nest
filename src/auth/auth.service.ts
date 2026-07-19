import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}
  async registerUser(email: string, password: string) {
    const hashPassword = await bcrypt.hash(password, 10);
    const userRegistered = this.userRepository.create({
      email: email,
      password: hashPassword,
    });
    return this.userRepository.save(userRegistered);
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      return 'No user found';
    } else {
      if (await bcrypt.compare(password, user.password)) {
        return {
          token: this.jwtService.sign({ id: user.id }),
        };
      } else {
        throw new UnauthorizedException('Invalid Credentials');
      }
    }
  }
}
