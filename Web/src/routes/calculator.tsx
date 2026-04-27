import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { isAuthed, logout } from "@/lib/auth";

export const Route = createFileRoute("/calculator")({
  component: Calculator,
});

type Category = "length" | "mass" | "temperature";

const units: Record<Exclude<Category, "temperature">, Record<string, number>> = {
  length: {
    Milímetro: 0.001,
    Centímetro: 0.01,
    Metro: 1,
    Kilómetro: 1000,
    Pulgada: 0.0254,
    Pie: 0.3048,
    Yarda: 0.9144,
    Milla: 1609.344,
  },
  mass: {
    Miligramo: 0.000001,
    Gramo: 0.001,
    Kilogramo: 1,
    Tonelada: 1000,
    Onza: 0.0283495,
    Libra: 0.453592,
  },
};

const tempUnits = ["Celsius", "Fahrenheit", "Kelvin"] as const;
type TempUnit = (typeof tempUnits)[number];

function convertTemp(value: number, from: TempUnit, to: TempUnit): number {
  let c = value;
  if (from === "Fahrenheit") c = (value - 32) * (5 / 9);
  if (from === "Kelvin") c = value - 273.15;
  if (to === "Celsius") return c;
  if (to === "Fahrenheit") return c * (9 / 5) + 32;
  return c + 273.15;
}

const labels: Record<Category, string> = {
  length: "Longitud",
  mass: "Masa",
  temperature: "Temperatura",
};

function Calculator() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category>("length");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("Metro");
  const [to, setTo] = useState("Kilómetro");

  useEffect(() => {
    if (!isAuthed()) navigate({ to: "/" });
  }, [navigate]);

  useEffect(() => {
    if (category === "length") {
      setFrom("Metro");
      setTo("Kilómetro");
    } else if (category === "mass") {
      setFrom("Kilogramo");
      setTo("Gramo");
    } else {
      setFrom("Celsius");
      setTo("Fahrenheit");
    }
  }, [category]);

  const optionList =
    category === "temperature" ? [...tempUnits] : Object.keys(units[category]);

  const num = parseFloat(value);
  let result = "";
  if (!isNaN(num)) {
    if (category === "temperature") {
      result = convertTemp(num, from as TempUnit, to as TempUnit).toFixed(4);
    } else {
      const u = units[category];
      if (u[from] && u[to]) {
        result = ((num * u[from]) / u[to]).toString();
      }
    }
  }

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-card p-8 md:p-10 space-y-8"
        style={{ boxShadow: "var(--shadow-elegant)" }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Calculadora</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Conversión de unidades
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-medium text-muted-foreground hover:text-primary transition"
          >
            Salir
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-secondary">
          {(Object.keys(labels) as Category[]).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-lg py-2 text-sm font-medium transition ${
                category === c
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-secondary-foreground hover:bg-accent"
              }`}
            >
              {labels[c]}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Valor</label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">De</label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {optionList.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">A</label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {optionList.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl p-6 text-center"
          style={{ background: "var(--gradient-hero)" }}
        >
          <p className="text-xs uppercase tracking-wider text-primary-foreground/80">
            Resultado
          </p>
          <p className="mt-2 text-4xl font-bold text-primary-foreground break-all">
            {result || "—"}
          </p>
          <p className="mt-1 text-sm text-primary-foreground/80">{to}</p>
        </div>
      </div>
    </div>
  );
}
