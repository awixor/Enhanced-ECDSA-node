import express, { Request, Response } from "express";
import cors from "cors";
import { getAccounts } from "./utils/genetateKeys";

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

console.log(balances);

app.post("/send", (req: Request, res: Response) => {
  const { sender, recipient, amount } = req.body;

  setInitialBalance(sender);
  setInitialBalance(recipient);

  if (balances[sender] < amount) {
    res.status(400).send({ message: "Not enough funds!" });
  } else {
    balances[sender] -= amount;
    balances[recipient] += amount;
    res.send({ balance: balances[sender] });
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});

function setInitialBalance(address: string): void {
  if (!balances[address]) {
    balances[address] = 0;
  }
}
