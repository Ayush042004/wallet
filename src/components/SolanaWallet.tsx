import { useState, useEffect } from "react";
import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

export function SolanaWallet({ mnemonic }: { mnemonic: string }) {
  const [wallets, setWallets] = useState<{ publicKey: string; privateKey: string }[]>([]);

 
  useEffect(() => {
    const stored = localStorage.getItem("solWallets");
    if (stored) setWallets(JSON.parse(stored));
  }, []);


  const saveWallets = (updated: typeof wallets) => {
    setWallets(updated);
    localStorage.setItem("solWallets", JSON.stringify(updated));
  };

  const addWallet = async () => {
    const seed = await mnemonicToSeed(mnemonic);
    const path = `m/44'/501'/${wallets.length}'/0'`;
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    const keypair = Keypair.fromSecretKey(secret);

    const wallet = {
      publicKey: keypair.publicKey.toBase58(),
      privateKey: Buffer.from(secret).toString("hex"),
    };

    saveWallets([...wallets, wallet]);
  };

  const deleteWallet = (index: number) => {
    const updated = wallets.filter((_, i) => i !== index);
    saveWallets(updated);
  };

  return (
    <Card className="bg-gray-900 border-gray-800 w-full">
      <CardHeader>
        <CardTitle className="text-lg">Solana Wallets</CardTitle>
      </CardHeader>
      <CardContent>
        <Button
          onClick={addWallet}
          className="bg-gray-700 hover:bg-gray-600 w-full mb-4"
        >
          Add Solana Wallet
        </Button>
        {wallets.map((w, i) => (
          <div key={i} className="bg-gray-800 p-3 rounded mb-2 text-sm">
            <div><strong>Public:</strong> {w.publicKey}</div>
            <div><strong>Private:</strong> {w.privateKey}</div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteWallet(i)}
              className="mt-2"
            >
              Delete
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
