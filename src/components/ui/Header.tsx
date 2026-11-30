import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { SHOP_CONFIG } from '../../config/shop';

interface HeaderProps {
  soundEnabled: boolean;
  isFullscreen: boolean;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
}

/**
 * En-tête discret :
 * - À gauche : nom de la boutique (retour à l'accueil au clic)
 * - À droite : bouton son ambiant on/off et bouton plein écran
 */
export function Header({
  soundEnabled,
  isFullscreen,
  onToggleSound,
  onToggleFullscreen,
  onGoHome,
}: HeaderProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 sm:px-7 sm:py-5">
      <button
        type="button"
        onClick={onGoHome}
        className="pointer-events-auto max-w-[62vw] truncate rounded-full bg-[#F3EBDD]/85 px-4 py-2 text-left text-xs font-medium tracking-wide text-[#14110F] shadow-sm ring-1 ring-[#14110F]/10 transition-colors hover:bg-[#F3EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] sm:max-w-none sm:text-sm"
        aria-label="Retourner à l'accueil de la galerie"
      >
        <span className="font-editorial text-sm font-semibold sm:text-base">
          {SHOP_CONFIG.nom}
        </span>
      </button>

      <div className="pointer-events-auto flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={
            soundEnabled ? SHOP_CONFIG.textes.sonActif : SHOP_CONFIG.textes.sonInactif
          }
          title={
            soundEnabled ? SHOP_CONFIG.textes.sonActif : SHOP_CONFIG.textes.sonInactif
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBDD]/85 text-[#14110F] shadow-sm ring-1 ring-[#14110F]/10 transition-colors hover:bg-[#14110F] hover:text-[#F3EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] sm:h-11 sm:w-11"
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
              ? SHOP_CONFIG.textes.pleinEcranActif
              : SHOP_CONFIG.textes.pleinEcranInactif
          }
          title={
            isFullscreen
              ? SHOP_CONFIG.textes.pleinEcranActif
              : SHOP_CONFIG.textes.pleinEcranInactif
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBDD]/85 text-[#14110F] shadow-sm ring-1 ring-[#14110F]/10 transition-colors hover:bg-[#14110F] hover:text-[#F3EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] sm:h-11 sm:w-11"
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
