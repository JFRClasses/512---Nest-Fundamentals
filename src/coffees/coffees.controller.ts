import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { CoffeesService } from './coffees.service';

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
    console.log(id);
    console.log(31);
    return id;
  }
}
