import { Module, OnApplicationShutdown } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SnippetsModule } from './snippets/snippets.module';

let memoryMongo: MongoMemoryServer | null = null;

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: async () => {
        if (process.env.MONGO_URI) {
          return { uri: process.env.MONGO_URI };
        }

        memoryMongo = await MongoMemoryServer.create({
          instance: { dbName: 'snippet-vault' },
        });

        return { uri: memoryMongo.getUri() };
      },
    }),
    SnippetsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnApplicationShutdown {
  async onApplicationShutdown() {
    if (memoryMongo) {
      await memoryMongo.stop();
      memoryMongo = null;
    }
  }
}