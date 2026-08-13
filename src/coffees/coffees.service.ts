import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';
import { CreateCoffee } from './dtos/create-coffee.dto';
import { UpdateCoffee } from './dtos/update-coffee.dto';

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
  /* Spread Operator ...
const newCoffee : Coffee = {
      id: this.coffees.length + 1,
      name: createCoffeeDto.name,
      origin: createCoffeeDto.origin,
      price: createCoffeeDto.price,
    };

*/
  create(createCoffeeDto: CreateCoffee): Coffee {
    const newCoffee: Coffee = {
      id: this.coffees.length + 1,
      ...createCoffeeDto,
    };
    this.coffees.push(newCoffee);
    return newCoffee;
  }

  update(id: number, updateCoffeeDto: UpdateCoffee) {
    const coffee = this.findOne(id);

    const updatedCoffee: Coffee = {
      id: coffee.id,
      ...updateCoffeeDto,
    };

    const index = this.coffees.findIndex((item) => item.id === id);
    this.coffees[index] = updatedCoffee;
    return updatedCoffee;
    // arreglo[4] = nuevo
  }
}
