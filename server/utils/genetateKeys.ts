import { bytesToHex, hexToBytes } from "ethereum-cryptography/utils";
import { keccak256 } from "ethereum-cryptography/keccak";

const getEthereumAddress = (publicKey: string) => {
  const pubKeyBytes = hexToBytes(publicKey);

  const pubKeyWithoutPrefix = pubKeyBytes.slice(1);

  const hash = keccak256(pubKeyWithoutPrefix);

  const addressBytes = hash.slice(-20);

  return "0x" + bytesToHex(addressBytes);
};

const getAccounts = () => {
  // Predefined accounts with initial balances
  // These addresses correspond to predefined private keys on the client
  return {
    "0x16bb6031cbf3a12b899ab99d96b64b7bbd719705": 100,
    "0x008aeeda4d805471df9b2a5b0f38a0c3bcba786b": 50,
    "0xe11ba2b4d45eaed5996cd0823791e0c93114882d": 75,
  };
};

export { getAccounts, getEthereumAddress };
