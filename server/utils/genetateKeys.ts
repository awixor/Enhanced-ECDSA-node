import * as secp from "ethereum-cryptography/secp256k1";
import { bytesToHex, hexToBytes, toHex } from "ethereum-cryptography/utils";
import { keccak256 } from "ethereum-cryptography/keccak";

const generatePrivateKey = () => {
  return secp.utils.randomPrivateKey();
};

const generatePublicKey = (privateKey: string) => {
  return secp.getPublicKey(privateKey);
};

const getEthereumAddress = (publicKey: string) => {
  const pubKeyBytes = hexToBytes(publicKey);

  const pubKeyWithoutPrefix = pubKeyBytes.slice(1);

  const hash = keccak256(pubKeyWithoutPrefix);

  const addressBytes = hash.slice(-20);

  return "0x" + bytesToHex(addressBytes);
};

const getAccounts = () => {
  return {
    [getEthereumAddress(
      toHex(generatePublicKey(toHex(generatePrivateKey())))
    )]: 100,
    [getEthereumAddress(
      toHex(generatePublicKey(toHex(generatePrivateKey())))
    )]: 50,
    [getEthereumAddress(
      toHex(generatePublicKey(toHex(generatePrivateKey())))
    )]: 75,
  };
};

export {
  generatePrivateKey,
  generatePublicKey,
  getAccounts,
  getEthereumAddress,
};
