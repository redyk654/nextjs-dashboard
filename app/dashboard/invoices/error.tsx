'use client';
 
import { useEffect } from 'react';
 
export default function ErrorInvoicePage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionnellement enregistrer l'erreur dans un service de rapport d'erreurs
    console.error(error);
  }, [error]);
 
  return (
    <main className="flex h-full flex-col items-center justify-center">
      <h2 className="text-center">{"Quelque chose s'est mal passé !"}</h2>
      <button
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={
          // Tentative de récupération en re-rendant la route des factures
          () => reset()
        }
      >
        Réessayer
      </button>
    </main>
  );
}