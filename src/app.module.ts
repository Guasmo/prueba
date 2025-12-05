import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';;
import { ProductModule } from './product/product.module';
import { OrderModule } from './order/order.module';
import { UserModule } from './user/user.module';
import { SellerModule } from './seller/seller.module';
import { PrismaModule } from './prisma/prisma.module';
import { ClientModule } from './client/client.module';

@Module({
  imports: [ProductModule, OrderModule, UserModule, SellerModule, PrismaModule, ClientModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
