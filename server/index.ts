import express, { Request, Response } from "express";
import cors from "cors";
import { getAccounts } from "./utils/genetateKeys";
import { verifyTransaction } from "./utils/signatureVerification";

const app = express();
const port = 3042;

app.use(cors());
app.use(express.json());

const balances: { [key: string]: number } = getAccounts();

app.get("/balance/:address", (req: Request, res: Response) => {
  const { address } = req.params;
  const balance = balances[address] || 0;

  res.send({ balance });
});

app.post("/send", (req: Request, res: Response) => {
  const { sender, recipient, amount, signature, recoveryBit } = req.body;

  // Validate required fields
  if (!signature || recoveryBit === undefined) {
    res.status(400).send({ message: "Missing signature or recovery bit!" });
    return;
  }

  // Verify the signature and recover the address
  const recoveredAddress = verifyTransaction(
    sender,
    recipient,
    amount,
    signature,
    recoveryBit
  );

  if (!recoveredAddress) {
    res.status(400).send({ message: "Invalid signature!" });
    return;
  }

  // Validate that the recovered address exists in balances (has funds)
  if (!(recoveredAddress in balances)) {
    res.status(400).send({ message: "Address not found in system!" });
    return;
  }

  setInitialBalance(recipient);

  // Verify the recovered address has sufficient funds
  if (balances[recoveredAddress] < amount) {
    res.status(400).send({ message: "Not enough funds!" });
    return;
  }

  // Move funds from recovered address to recipient
  balances[recoveredAddress] -= amount;
  balances[recipient] += amount;
  res.send({ balance: balances[recoveredAddress] });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});

function setInitialBalance(address: string): void {
  if (!balances[address]) {
    balances[address] = 0;
  }
}
