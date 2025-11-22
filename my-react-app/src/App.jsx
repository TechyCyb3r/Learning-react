import List from "./List.jsx"

function App() {
  const fruits = [
    { id: 1, name: 'Apple', calories: 52 },
    { id: 2, name: 'Cherry', calories: 50 },
    { id: 3, name: 'Banana', calories: 89 },
    { id: 4, name: 'Date', calories: 282 },
    { id: 5, name: 'Elderberry', calories: 73 }
  ];
  const vegetables = [
    { id: 6, name: 'Carrot', calories: 41 },
    { id: 7, name: 'Broccoli', calories: 55 },
    { id: 8, name: 'Spinach', calories: 23 },
    { id: 9, name: 'Potato', calories: 77 },
    { id: 10, name: 'Tomato', calories: 18 }
  ];
  return (
    <>
      {fruits.length > 0 && <List items={fruits} />}
      {vegetables.length > 0 && <List items={vegetables} />}
    </>
  );
}

export default App
