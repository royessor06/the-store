import { AlertTriangle, ArrowRight } from 'lucide-react';
import { BUILTIN_SHOPS, DEFAULT_SHOP_ID } from '../shops/registry';

interface ConfigErrorScreenProps {
  shopId: string;
  errors: string[];
}

/**
 * Écran d'erreur explicite affiché si la boutique demandée dans l'URL
 * est introuvable ou si sa configuration ShopConfig échoue à la validation.
 */
export function ConfigErrorScreen({ shopId, errors }: ConfigErrorScreenProps) {
  const availableShops = Object.values(BUILTIN_SHOPS);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#F3EBDD] px-4 py-12 text-[#14110F]">
      <div className="w-full max-w-xl rounded-3xl border border-[#C8A96A]/45 bg-[#FAF6EE] p-6 shadow-xl sm:p-9">
        <div className="flex items-center gap-3 text-[#9E2A2B]">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9E2A2B]/10">
            <AlertTriangle aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#14110F]/60">
              THE STORE — Validation de boutique
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-[#14110F] sm:text-3xl">
              Configuration invalide ou introuvable
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#14110F]/80">
          Impossible de charger la boutique{' '}
          <code className="rounded bg-[#EAE0CF] px-1.5 py-0.5 font-mono text-xs font-semibold">
            {shopId}
          </code>
          . Vérifiez les anomalies ci-dessous :
        </p>

        <ul
          aria-label="Liste des erreurs de configuration"
          className="mt-4 space-y-2 rounded-2xl border border-[#14110F]/10 bg-[#F3EBDD] p-4 text-xs leading-relaxed text-[#14110F]"
        >
          {errors.map((err, index) => (
            <li key={`${index}-${err}`} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E2A2B]"
              />
              <span>{err}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-[#14110F]/10 pt-5">
          <p className="text-xs font-medium text-[#14110F]/70">
            Accéder à une boutique intégrée :
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {availableShops.map((cfg) => {
              const isDefault = cfg.identite.id === DEFAULT_SHOP_ID;
              return (
                <a
                  key={cfg.identite.id}
                  href={`/?shop=${encodeURIComponent(cfg.identite.id)}`}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isDefault
                      ? 'bg-[#14110F] text-[#F3EBDD] hover:bg-[#C8A96A] hover:text-[#14110F]'
                      : 'border border-[#14110F]/20 bg-[#EAE0CF] text-[#14110F] hover:border-[#14110F]'
                  }`}
                >
                  <span>{cfg.identite.nom}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
