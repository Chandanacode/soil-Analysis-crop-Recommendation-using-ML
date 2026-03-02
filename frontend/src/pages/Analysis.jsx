import { useState } from "react";
import axios from "axios";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FlaskConical, Loader2 } from "lucide-react";

export default function Analysis() {
  const [form, setForm] = useState({
    N: "", P: "", K: "", temperature: "", humidity: "", ph: "", rainfall: ""
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      // Convert numeric fields to numbers
      const payload = {
        N: parseFloat(form.N),
        P: parseFloat(form.P),
        K: parseFloat(form.K),
        temperature: parseFloat(form.temperature),
        humidity: parseFloat(form.humidity),
        ph: parseFloat(form.ph),
        rainfall: parseFloat(form.rainfall),
      };

      const res = await axios.post("http://127.0.0.1:8000/predict", payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res?.data) {
        setResult(res.data);
      } else {
        alert("No response from backend.");
      }
    } catch (err) {
      console.error(err);
      alert("Error calling backend. Make sure FastAPI is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">Soil Analysis & Crop Recommendation</h1>
            <p className="text-muted-foreground">Enter soil parameters for a recommended crop</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FlaskConical className="h-5 w-5 text-primary" /> Soil Parameters</CardTitle>
              <CardDescription>Provide N, P, K, pH and environmental data</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="N">Nitrogen (N)</Label>
                  <Input id="N" name="N" value={form.N} onChange={handleChange} type="number" step="0.01" required />
                </div>
                <div>
                  <Label htmlFor="P">Phosphorus (P)</Label>
                  <Input id="P" name="P" value={form.P} onChange={handleChange} type="number" step="0.01" required />
                </div>
                <div>
                  <Label htmlFor="K">Potassium (K)</Label>
                  <Input id="K" name="K" value={form.K} onChange={handleChange} type="number" step="0.01" required />
                </div>
                <div>
                  <Label htmlFor="ph">pH</Label>
                  <Input id="ph" name="ph" value={form.ph} onChange={handleChange} type="number" step="0.1" required />
                </div>
                <div>
                  <Label htmlFor="temperature">Temperature (°C)</Label>
                  <Input id="temperature" name="temperature" value={form.temperature} onChange={handleChange} type="number" step="0.1" required />
                </div>
                <div>
                  <Label htmlFor="humidity">Humidity (%)</Label>
                  <Input id="humidity" name="humidity" value={form.humidity} onChange={handleChange} type="number" step="0.1" required />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="rainfall">Rainfall (mm)</Label>
                  <Input id="rainfall" name="rainfall" value={form.rainfall} onChange={handleChange} type="number" step="0.1" required />
                </div>

                <div className="md:col-span-2">
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <><Loader2 className="animate-spin mr-2 h-4 w-4" />Analyzing...</> : "Get Recommendation"}
                  </Button>
                </div>
              </form>

              {result && (
                <div className="mt-6 p-4 border rounded bg-accent">
                  <h3 className="text-lg font-semibold">Recommended Crop</h3>
                  <p className="text-2xl font-bold text-primary">{result.crop}</p>
                  <p className="text-sm text-muted-foreground">Confidence: {result.confidence ? ${(result.confidence*100).toFixed(1)}% : "N/A"}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}