import { useState, FormEvent, ChangeEvent } from "react";
import server from "./server";
import { signTransaction } from "./utils/hashFunctions";

interface TransferProps {
  address: string;
  setBalance: (balance: number) => void;
  privateKey: Uint8Array;
}

function Transfer({ address, setBalance, privateKey }: TransferProps) {
  const [sendAmount, setSendAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue =
    (setter: (value: string) => void) => (evt: ChangeEvent<HTMLInputElement>) =>
      setter(evt.target.value);

  async function transfer(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    try {
      const amount = parseInt(sendAmount);
      const { signature, recoveryBit } = await signTransaction(
        address,
        recipient,
        amount,
        privateKey
      );

      const {
        data: { balance },
      } = await server.post(`send`, {
        sender: address,
        amount,
        recipient,
        signature,
        recoveryBit,
      });
      setBalance(balance);
      setSendAmount("");
      setRecipient("");
    } catch (ex: any) {
      alert(ex.response?.data?.message || "Transaction failed");
    }
  }

  return (
    <form className="container transfer" onSubmit={transfer}>
      <h1>Send Transaction</h1>

      <label>
        Send Amount
        <input
          placeholder="1, 2, 3..."
          value={sendAmount}
          onChange={setValue(setSendAmount)}
        ></input>
      </label>

      <label>
        Recipient
        <input
          placeholder="Type an address, for example: 0x2"
          value={recipient}
          onChange={setValue(setRecipient)}
        ></input>
      </label>

      <input type="submit" className="button" value="Transfer" />
    </form>
  );
}

export default Transfer;
