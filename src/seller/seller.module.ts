import { Module } from '@nestjs/common';
import { SellerService } from './seller.service';
import { SellerController } from './seller.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [SellerController],
  providers: [SellerService],
  imports: [PrismaModule]
})
export class SellerModule { }
