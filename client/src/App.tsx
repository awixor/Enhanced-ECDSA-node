import Wallet from "./Wallet";
import Transfer from "./Transfer";
import "./App.scss";
import { useState, useMemo } from "react";
import { getPredefinedAccounts } from "./utils/generateKeys";

function App() {
  const [balance, setBalance] = useState<number>(0);
  const [address, setAddress] = useState<string>("");
  const [selectedAccountIndex, setSelectedAccountIndex] = useState<number>(0);

  const predefinedAccounts = useMemo(() => getPredefinedAccounts(), []);

  const privateKey = predefinedAccounts[selectedAccountIndex].privateKey;

  return (
    <div className="app">
      <div className="container account-selector">
        <h2>Select Account</h2>
        <div className="account-buttons">
          {predefinedAccounts.map((account, index) => (
            <button
              key={index}
              onClick={() => setSelectedAccountIndex(index)}
              className={selectedAccountIndex === index ? "active" : ""}
            >
              Account {index + 1} ({account.address.slice(0, 10)}...)
            </button>
          ))}
        </div>
      </div>
      <Wallet
        privateKey={privateKey}
        balance={balance}
        setBalance={setBalance}
        address={address}
        setAddress={setAddress}
      />
      <Transfer
        privateKey={privateKey}
        setBalance={setBalance}
        address={address}
      />
    </div>
  );
}

export default App;
