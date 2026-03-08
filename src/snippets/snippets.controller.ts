import { Controller, Get, Post, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { SnippetsService } from './snippets.service';

@Controller('snippets')
export class SnippetsController {
  constructor(private readonly snippetsService: SnippetsService) {}

  @Get()
  findAll(@Query('q') query?: string) {
    return this.snippetsService.findAll(query);
  }

  @Post()
  create(@Body() body: any) {
    return this.snippetsService.create(body);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.snippetsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.snippetsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.snippetsService.remove(id);
  }
}