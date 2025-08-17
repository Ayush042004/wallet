import { useState, useEffect } from "react";
import { mnemonicToSeed } from "bip39";
import { Wallet, HDNodeWallet } from "ethers";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

export function ETHwallet({ mnemonic }: { mnemonic: string }) {
  const [wallets, setWallets] = useState<{ publicKey: string; privateKey: string }[]>([]);


  useEffect(() => {
    const stored = localStorage.getItem("ethWallets");
    if (stored) setWallets(JSON.parse(stored));
  }, []);


  const saveWallets = (updated: typeof wallets) => {
    setWallets(updated);
    localStorage.setItem("ethWallets", JSON.stringify(updated));
  };

  const addWallet = async () => {
    const seed = await mnemonicToSeed(mnemonic);
    const hdNode = HDNodeWallet.fromSeed(seed);
    const path = `m/44'/60'/${wallets.length}'/0'`;
    const child = hdNode.derivePath(path);
    const wallet = new Wallet(child.privateKey);

    saveWallets([
      ...wallets,
      { publicKey: wallet.address, privateKey: wallet.privateKey },
    ]);
  };

  const deleteWallet = (index: number) => {
    const updated = wallets.filter((_, i) => i !== index);
    saveWallets(updated);
  };

  return (
    <Card className="bg-gray-900 border-gray-800 w-full">
      <CardHeader>
        <CardTitle className="text-lg">Ethereum Wallets</CardTitle>
      </CardHeader>
      <CardContent>
        <Button
          onClick={addWallet}
          className="bg-gray-700 hover:bg-gray-600 w-full mb-4"
        >
          Add ETH Wallet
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
