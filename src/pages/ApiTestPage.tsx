import React, { useState } from 'react';
import { fetchCargoProgress } from '@/services/api/customsApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export default function ApiTestPage() {
  const [mblNo, setMblNo] = useState('');
  const [hblNo, setHblNo] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetch = async () => {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetchCargoProgress(mblNo, hblNo, year);
      if (response.result) {
        setResult(response.data);
      } else {
        setError(response.message || 'Unknown Error');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Cargo Progress API Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mbl">MBL No</Label>
              <Input 
                id="mbl" 
                value={mblNo} 
                onChange={(e) => setMblNo(e.target.value)} 
                placeholder="Master B/L" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hbl">HBL No</Label>
              <Input 
                id="hbl" 
                value={hblNo} 
                onChange={(e) => setHblNo(e.target.value)} 
                placeholder="House B/L" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input 
                id="year" 
                value={year} 
                onChange={(e) => setYear(e.target.value)} 
                placeholder="2024" 
              />
            </div>
          </div>
          
          <Button onClick={handleFetch} disabled={loading} className="w-full">
            {loading ? 'Fetching...' : 'Fetch Cargo Info'}
          </Button>

          {error && (
            <div className="p-4 bg-red-100 text-red-800 rounded-md">
              Error: {error}
            </div>
          )}

          {result && (
            <div className="mt-4 p-4 bg-slate-100 rounded-md overflow-auto max-h-96">
              <pre className="text-xs">{JSON.stringify(result, null, 2)}</pre>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="mt-8 text-sm text-gray-500">
        <p>API Key: {import.meta.env.VITE_CUSTOMS_API_KEY ? 'Loaded' : 'Missing'}</p>
      </div>
    </div>
  );
}
