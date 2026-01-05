import { useEffect } from "react";
import server from "./server";
import { getEthereumAddress } from "./utils/generateKeys";

interface WalletProps {
  address: string;
  setAddress: (address: string) => void;
  balance: number;
  setBalance: (balance: number) => void;
  privateKey: Uint8Array;
}

function Wallet({
  address,
  setAddress,
  balance,
  setBalance,
  privateKey,
}: WalletProps) {
  useEffect(() => {
    const derivedAddress = getEthereumAddress(privateKey);
    setAddress(derivedAddress);

    const fetchBalance = async () => {
      try {
        const {
          data: { balance },
        } = await server.get(`balance/${derivedAddress}`);
        setBalance(balance);
      } catch (ex) {
        setBalance(0);
      }
    };

    fetchBalance();
  }, [privateKey, setAddress, setBalance]);

  return (
    <div className="container wallet">
      <h1>Your Wallet</h1>

      <label>
        Wallet Address
        <input
          placeholder="Your address will appear here"
          value={address}
          readOnly
        ></input>
      </label>

      <div className="balance">Balance: {balance}</div>
    </div>
  );
}

export default Wallet;
