import { useState } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import type { ShopDefinition } from '../types/shop';

interface HeaderProps {
  shop: ShopDefinition;
  soundEnabled: boolean;
  isFullscreen: boolean;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
}

/**
 * En-tête discret de la galerie :
 * nom (et logo optionnel) de la boutique à gauche, son ambiant et plein écran à droite.
 */
export function Header({
  shop,
  soundEnabled,
  isFullscreen,
  onToggleSound,
  onToggleFullscreen,
  onGoHome,
}: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 sm:px-7 sm:py-5">
      <button
        type="button"
        onClick={onGoHome}
        className="pointer-events-auto inline-flex max-w-[62vw] items-center gap-2 truncate rounded-full bg-cream/85 px-4 py-2 text-left text-xs font-medium tracking-wide text-velvet shadow-sm ring-1 ring-velvet/10 transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:max-w-none sm:text-sm"
        aria-label={`Retourner à l'accueil de ${shop.nom}`}
      >
        {shop.logo && !logoError && (
          <img
            src={shop.logo}
            alt=""
            onError={() => setLogoError(true)}
            className="h-5 w-5 shrink-0 rounded-full object-contain"
          />
        )}
        <span className="font-editorial truncate text-sm font-semibold sm:text-base">
          {shop.nom}
        </span>
      </button>

      <div className="pointer-events-auto flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? shop.textes.sonActif : shop.textes.sonInactif}
          title={soundEnabled ? shop.textes.sonActif : shop.textes.sonInactif}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/85 text-velvet shadow-sm ring-1 ring-velvet/10 transition-colors hover:bg-velvet hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
        >
          {soundEnabled ? (
            <Volume2 aria-hidden="true" className="h-4 w-4" />
          ) : (
            <VolumeX aria-hidden="true" className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-pressed={isFullscreen}
          aria-label={
            isFullscreen
              ? shop.textes.pleinEcranActif
              : shop.textes.pleinEcranInactif
          }
          title={
            isFullscreen
              ? shop.textes.pleinEcranActif
              : shop.textes.pleinEcranInactif
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/85 text-velvet shadow-sm ring-1 ring-velvet/10 transition-colors hover:bg-velvet hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
        >
          {isFullscreen ? (
            <Minimize2 aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
      </div>
    </header>
  );
}
