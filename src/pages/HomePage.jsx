import React from "react";
import { Link } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";

const quickLinks = [
  { label: "Var ska du ha el?", to: "/address" },
  { label: "Välj elavtal", to: "/plan" },
  { label: "Fyll i med BankID", to: "/bankid" },
  { label: "Bekräfta uppgifter (Bas)", to: "/confirm?view=1" },
  { label: "Bekräfta uppgifter (Frågor)", to: "/confirm?view=2" },
  { label: "Bekräfta uppgifter (Summering)", to: "/confirm?view=3" },
  { label: "Bekräftelsesida", to: "/success" },
  { label: "Kontakta oss", to: "/contact" },
  { label: "Vi hjälper dig att teckna", to: "/assist" },
];

export default function HomePage() {
  return (
    <AppShell containerClassName="bg-slate-50">
      <div className="px-6 py-10 space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            Prototyp
          </p>
          <h1 className="text-3xl font-bold text-slate-900">Elavtal – demoflöde</h1>
          <p className="text-slate-600">
            Klickbar prototyp baserad på Google Stitch-exporten. Flödet sparar val lokalt för att
            simulera data mellan skärmar.
          </p>
        </header>

        <section className="space-y-3">
          <Link to="/address" className="block">
            <Button className="w-full text-base">Starta flödet</Button>
          </Link>
          <p className="text-sm text-slate-500">
            Tips: Gå tillbaka hit för att hoppa mellan skärmar.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Snabblänkar</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:border-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
