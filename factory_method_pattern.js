// ❌ Código sin patrón - creación directa
class Car {
  constructor(model) {
    this.model = model;
  }
}

class Bike {
  constructor(model) {
    this.model = model;
  }
}

// Creación dispersa por el código
const car = new Car('Toyota');
const bike = new Bike('Yamaha');

// ✅ Factory Method - centraliza creación
class VehicleFactory {
  static createVehicle(type, model) {
    switch (type) {
      case 'car':
        return new Car(model);
      case 'bike':
        return new Bike(model);
      default:
        throw new Error('Tipo de vehículo desconocido');
    }
  }
}

// Uso centralizado
const vehicle1 = VehicleFactory.createVehicle('car', 'Toyota');
const vehicle2 = VehicleFactory.createVehicle('bike', 'Yamaha');