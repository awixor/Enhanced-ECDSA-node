import { keccak256 } from "ethereum-cryptography/keccak";
import * as secp from "ethereum-cryptography/secp256k1";
import { bytesToHex, utf8ToBytes } from "ethereum-cryptography/utils";

const hashMessage = (message: Uint8Array) => {
  return keccak256(message);
};

const signMessage = async (message: Uint8Array, privateKey: Uint8Array) => {
  const hash = hashMessage(message);
  const [signature, recoveryBit] = await secp.sign(hash, privateKey, {
    recovered: true,
  });
  // Signature is already in compact format (64 bytes: r + s)
  return { signatureBytes: signature as Uint8Array, recoveryBit };
};

const signTransaction = async (
  sender: string,
  recipient: string,
  amount: number,
  privateKey: Uint8Array
) => {
  const message = JSON.stringify({ sender, recipient, amount });
  const messageBytes = utf8ToBytes(message);
  const { signatureBytes, recoveryBit } = await signMessage(
    messageBytes,
    privateKey
  );

  return {
    signature: bytesToHex(signatureBytes),
    recoveryBit,
  };
};

export { hashMessage, signMessage, signTransaction };
