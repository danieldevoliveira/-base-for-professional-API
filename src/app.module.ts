import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({  //depois de intalar o typeORM é necessario adicionar as configuraçoes do banco dentro do forRoot
    type:'sqlite',
    database:'db',
    entities:[__dirname + '/**/*.entity{.ts,.js}'],
    synchronize:true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
