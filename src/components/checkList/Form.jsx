const Form = (props) => {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  function handleSubmit(e) {
    e.preventDefault();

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
};

export default Form;
