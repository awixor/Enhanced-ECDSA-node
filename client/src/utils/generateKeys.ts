import * as secp from "ethereum-cryptography/secp256k1";
import { bytesToHex, hexToBytes } from "ethereum-cryptography/utils";
import { keccak256 } from "ethereum-cryptography/keccak";

const generatePrivateKey = () => {
  return secp.utils.randomPrivateKey();
};

const generatePublicKey = (privateKey: Uint8Array) => {
  return secp.getPublicKey(privateKey);
};

const getEthereumAddress = (privateKey: Uint8Array) => {
  const publicKey = generatePublicKey(privateKey);
  const pubKeyWithoutPrefix = publicKey.slice(1);
  const hash = keccak256(pubKeyWithoutPrefix);
  const addressBytes = hash.slice(-20);

  return "0x" + bytesToHex(addressBytes);
};

// Predefined private keys for testing accounts
// These correspond to accounts with funds on the server
const PREDEFINED_PRIVATE_KEYS = [
  "6b911fd37cdf5c81d4c0adb1ab7fa822ed253ab0ad9aa18d77257c88b29b718e",
  "7a28b5ba57c53603b0b07b56bba752f7784bf506fa95edc395f5cf6c7514fe9d",
  "646f1ce2fdad0e6deeeb5c7e8e5543bdde65e86029e2fd9fc169899c440a7913",
];

const getPredefinedPrivateKeys = (): Uint8Array[] => {
  return PREDEFINED_PRIVATE_KEYS.map((hex) => hexToBytes(hex));
};

const getPredefinedAccounts = (): Array<{
  privateKey: Uint8Array;
  address: string;
}> => {
  return PREDEFINED_PRIVATE_KEYS.map((hex) => {
    const privateKey = hexToBytes(hex);
    const address = getEthereumAddress(privateKey);

    return { privateKey, address };
  });
};

export {
  generatePrivateKey,
  generatePublicKey,
  getEthereumAddress,
  getPredefinedPrivateKeys,
  getPredefinedAccounts,
};
