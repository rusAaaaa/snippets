import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Snippet extends Document {

  @Prop({ required: true })
  title: string;

  @Prop()
  content: string;

  @Prop([String])
  tags: string[];

  @Prop()
  type: string;

}

export const SnippetSchema = SchemaFactory.createForClass(Snippet);