import { Body, Controller, Get, Param, ParseIntPipe, HttpCode, HttpStatus, Post, Delete, Put, Patch } from '@nestjs/common';
import { ScreeningsService } from './screenings.service';
import { SubmitScreeningDto } from './dto/submit-screening.dto';
import { UpdateScreeningDto } from './dto/update-screening.dto';

@Controller('screenings')
export class ScreeningsController {
  constructor(private readonly screeningsService: ScreeningsService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async submit(@Body() body: SubmitScreeningDto) {
    return this.screeningsService.create(body);
  }

  @Get()
  async findAll() {
    return this.screeningsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.screeningsService.findOne(id);
  }

  @Put(':id')
  async replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: SubmitScreeningDto,
  ) {
    return this.screeningsService.updateReplace(id, body);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateScreeningDto,
  ) {
    return this.screeningsService.updatePartial(id, body);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.screeningsService.remove(id);
  }
}


