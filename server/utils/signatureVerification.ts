import * as secp from "ethereum-cryptography/secp256k1";
import {
  bytesToHex,
  hexToBytes,
  utf8ToBytes,
} from "ethereum-cryptography/utils";
import { keccak256 } from "ethereum-cryptography/keccak";

const getEthereumAddress = (publicKey: Uint8Array) => {
  const pubKeyWithoutPrefix = publicKey.slice(1);
  const hash = keccak256(pubKeyWithoutPrefix);
  const addressBytes = hash.slice(-20);

  return "0x" + bytesToHex(addressBytes);
};

const recoverPublicKey = (
  message: string,
  signature: string,
  recoveryBit: number
): Uint8Array => {
  const messageBytes = utf8ToBytes(message);
  const hash = keccak256(messageBytes);
  const signatureBytes = hexToBytes(signature);

  const publicKey = secp.recoverPublicKey(hash, signatureBytes, recoveryBit);
  return publicKey;
};

const verifyTransaction = (
  sender: string,
  recipient: string,
  amount: number,
  signature: string,
  recoveryBit: number
): string | null => {
  try {
    const message = JSON.stringify({ sender, recipient, amount });
    const publicKey = recoverPublicKey(message, signature, recoveryBit);
    const recoveredAddress = getEthereumAddress(publicKey);

    // Verify that the recovered address matches the sender
    if (recoveredAddress.toLowerCase() !== sender.toLowerCase()) {
      return null;
    }

    return recoveredAddress;
  } catch (error) {
    return null;
  }
};

export { verifyTransaction, getEthereumAddress, recoverPublicKey };
