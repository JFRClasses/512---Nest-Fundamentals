import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CoffeesService } from './coffees.service';
import type { CreateCoffee } from './dtos/create-coffee.dto';
import type { UpdateCoffee } from './dtos/update-coffee.dto';

@Controller('coffees')
export class CoffeesController {
  constructor(private coffeesService: CoffeesService) {}
  @Get()
  findAll() {
    console.log('[CoffeesController] Trayendo los cafes de la db');
    const coffees = this.coffeesService.findAll();
    console.log(`[CoffeesController] Se han traido ${coffees.length}  cafes`);
    return this.coffeesService.findAll();
  }
  // URL ----> Id Query String Path coffees/
  // Pipes --- Es una funciona que transforma un tipo de dato
  // 13/08/2026.  Ago 26th, 2026
  // 13.2    $13.20
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    console.log(`[CoffeesController] obteniendo Coffee por id ${id}`);
    const coffee = this.coffeesService.findOne(id);
    console.log('[CoffeesController] Coffee encontrado');
    return coffee;
  }

  @Post()
  create(@Body() createCoffeeDto: CreateCoffee) {
    console.log(`[CoffeesController] creando un coffee nuevo`);
    const coffee = this.coffeesService.create(createCoffeeDto);
    console.log(
      `[CoffeesController] nuevo coffee creado ${JSON.stringify(coffee)}`,
    );
    return coffee;
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCoffeeDto: UpdateCoffee,
  ) {
    const updatedCoffee = this.coffeesService.update(id, updateCoffeeDto);
    return updatedCoffee;
  }
}
