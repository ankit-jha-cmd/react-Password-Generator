import { useEffect, useState } from "react";

function PasswordGeneratorFunction() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  function generateRandom(length) {
    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+";
    for (let i = 0; i < length; i++) {
      password += str[Math.floor(Math.random() * str.length)];
    }
    return password;
  }

  useEffect(() => {
    setPassword(generateRandom(length));
  }, [length, numAllowed, charAllowed]);

  function copyPassword() {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="bg-black pl-15 pr-15 pt-5 pb-5 flex flex-col w-fit mx-auto justify-center rounded-2xl items-center gap-3 ">
      <div className="flex w-full">
        <input
          className="bg-white rounded-l pl-1 flex-1"
          type="text"
          value={password}
          readOnly
        />

        <button
          className="bg-blue-500 rounded-r p-2 w-24 text-l font-bold text-white"
          onClick={copyPassword}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="flex gap-2 items-center text-white">
        <div className="flex gap-0 items-center">
          <input
            type="range"
            min={8}
            max={22}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <span>Length ({length})</span>
        </div>

        <div className="flex gap-0 items-center">
          <input
            type="checkbox"
            checked={numAllowed}
            onChange={() => setNumAllowed(!numAllowed)}
          />
          <span>Nums</span>
        </div>

        <div className="flex gap-0 items-center">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed(!charAllowed)}
          />
          <span>Char</span>
        </div>
      </div>
    </div>
  );
}

export default PasswordGeneratorFunction;
