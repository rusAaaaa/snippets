import { ApiProperty } from '@nestjs/swagger';

export class CreateSnippetDto {

  @ApiProperty()
  title: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  language: string;

}