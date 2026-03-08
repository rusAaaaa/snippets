import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

// import { SnippetsModule } from './snippets/SnippetsModules.module';
import { SnippetsModule } from '../snippets.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/snippet-vault'),
    SnippetsModule,
  ],
})
export class AppModule {}