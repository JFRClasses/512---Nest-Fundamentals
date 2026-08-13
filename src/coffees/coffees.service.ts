import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';

@Injectable()
export class CoffeesService {
  private coffees: Coffee[] = [
    { id: 1, name: 'Espresso', origin: 'Italia', price: 20.0 },
    { id: 2, name: 'Latte', origin: 'Mexico', price: 10.0 },
    { id: 3, name: 'Frappe', origin: 'Colombia', price: 40.0 },
  ];

  findAll(): Coffee[] {
    return this.coffees;
  }

  findOne(id: number): Coffee {
    const coffee = this.coffees.find((item) => item.id === id);

    if (!coffee) {
      throw new NotFoundException(`No existe el cafe con id ${id}`);
    }

    return coffee;
  }
}
