
import { useCallback, useEffect, useState } from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) str += "0123456789";
    if (character) str += "!@#$%&*";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length+1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, number, character]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, character]);

  return (
    <div>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-900">
        
        <div className="flex">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-green-400 rounded-2xl"
            readOnly
            placeholder="Password"
          />
          <button className="bg-blue-600 text-white px-3 py-2 rounded-2xl">
            Copy
          </button>
        </div>

        <div className="flex text-sm gap-x-3 mt-3">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label>Length: {length}</label>
          </div>

          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumber((prev) => !prev)}
            />
            <label>Number</label>
          </div>

          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              checked={character}
              onChange={() => setCharacter((prev) => !prev)}
            />
            <label>Character</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;