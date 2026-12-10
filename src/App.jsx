import { useEffect } from "react";
import "./App.css";

const cars = [
  { id: 1, model: "Porsche 911 Turbo S", hp: 650, price: "$230,000" },
  { id: 2, model: "BMW M8 Competition", hp: 625, price: "$140,000" },
  { id: 3, model: "Toyota Supra 1JZ", hp: 500, price: "$95,000" },
];

export default function App() {
  useEffect(() => {
    console.log("🚗 Гараж загружен! Тачек в списке:", cars.length);
  }, []);

  function selectCar(car) {
    console.log(`🔥 Выбрано авто: ${car.model} | ${car.hp} л.с. | ${car.price}`);
  }

  function totalPower() {
    const sum = cars.reduce((acc, item) => acc + item.hp, 0);
    console.log(`⚡ Суммарная мощность всех авто: ${sum} л.с.`);
  }

  return (
    <div className="app">
      <header className="top">
        <h1>TOP GARAGE</h1>
        <button onClick={totalPower}>Сумма л.с. в консоль</button>
      </header>

      <div className="grid">
        {cars.map((car) => (
          <div className="card" key={car.id}>
            <h2>{car.model}</h2>
            <p>Мощность: {car.hp} л.с.</p>
            <p>Цена: {car.price}</p>
            <button onClick={() => selectCar(car)}>Тест-драйв</button>
          </div>
        ))}
      </div>
    </div>
  );
}