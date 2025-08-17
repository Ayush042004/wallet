import { useState } from 'react'
import './App.css'
import { generateMnemonic } from "bip39";
import { SolanaWallet } from './components/SolanaWallet';
import { ETHwallet } from './components/ETHwallet';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from './components/ui/input';




function App() {
  const [mnemonic, setMnemonic] = useState("");
  const [showMnemonic, setShowMnemonic] = useState(false);
  
  const createMnemonic = async function () {
    const mn = await generateMnemonic();
    setMnemonic(mn);
  }
  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-black to-gray-800  text-white p-6 flex flex-col gap-6'>
      <Card className='bg-gray-600 border-gray-800'>
        <CardHeader>
          <CardTitle className='text-2xl'>
            Seed Phrase
          </CardTitle>
          <Button
          variant="outline"
          size="sm"
          onClick={()=> setShowMnemonic(!showMnemonic)}
          className='border-gray-700 text-gray-300'>
{showMnemonic ? <EyeOff size={16}/>: <Eye size={16}/>}
          </Button>
        </CardHeader>
        <CardContent className='flex gap-2 items-center'>
          <Input
          value={showMnemonic ? mnemonic : "........."}
          readOnly
          className='bg-gray-800 border-gray-700 text-gray-200'/>
          <Button
          variant="default"
          className='bg-gray-700 hover:bg-gray-600'
          onClick={createMnemonic}
        >
            Generate
          </Button>
        </CardContent>
      </Card>
       {mnemonic && (
        <div className="flex flex-col lg:flex-row gap-6">
          <SolanaWallet mnemonic={mnemonic} />
          <ETHwallet mnemonic={mnemonic} />
        </div>
      )}
        
    
    

    </div>
    </>
  )
}

export default App
