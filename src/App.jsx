import { useState } from "react";
import "./App.css";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: true },
];

function App() {
  const handleNewItem = (quantity, description) => {
    console.log(quantity, description);
  };
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <Header />
      <Form onItem={handleNewItem} />
      <PackingList />
      <Status />
    </div>
  );
}

export default App;

function Header() {
  return (
    <header className="bg-orange-300 text-center text-8xl py-10">
      <div className="container mx-auto p-4">
        <h1 className="font-heading">🌄 Far Away 💼 </h1>
      </div>
    </header>
  );
}
function Form(props) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted");

    if (!description) return;
    props.onItem(quantity, description);

    setDescription("");
    setQuantity(1);
  }
  return (
    <div className="bg-amber-600 py-8 text-center text-white">
      <div className="container mx-auto">
        <div className="flex justify-center items-center gap-14">
          <h3 className="text-2xl">What do you need for 😍 your trip</h3>
          <form onSubmit={handleSubmit}>
            <select
              name="quantity"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="text-black mx-2 bg-amber-100 px-5 py-1.5 rounded-[50px]"
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>

            <input
              type="text"
              name=""
              id=""
              placeholder="Item..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="text-black mx-2 bg-amber-100 px-5 py-1.5 rounded-[50px]"
              required
            />

            <button
              type="submit"
              className="bg-emerald-500 px-5 py-1.5 rounded-[50px] text-amber-900 font-bold cursor-pointer hover:bg-emerald-600"
            >
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
function PackingList() {
  return (
    <div className="bg-amber-900 py-8 min-h-[58vh]">
      <div className="container mx-auto text-white text-center">
        <h3 className="text-2xl mb-4">Packing List</h3>
        <ul className="flex gap-x-10 gap-y-5 flex-wrap justify-center">
          {initialItems.map((item) => (
            <ListItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ListItem({ item }) {
  return (
    <li className={item.packed ? "line-through" : ""}>
      <span>{item.quantity} </span>
      <span>{item.description}</span>
      <button className="cursor-pointer pl-2">❌</button>
    </li>
  );
}

function Status() {
  return (
    <footer className="bg-emerald-500 py-8 ">
      <div className="container mx-auto text-center text-amber-900">
        <em className="text-xl">
          💼 You have X items on your list, and you are picked X (X%)
        </em>
      </div>
    </footer>
  );
}
