import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Download, Copy, Check, ArrowLeft } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface ShareableCardScreenProps {
  userData: UserData;
  isActive: boolean;
  onPrevious: () => void;
}

export function ShareableCardScreen({ userData, isActive, onPrevious }: ShareableCardScreenProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: '#32302F',
        logging: false,
      });

      const link = document.createElement('a');
      link.download = `wealthsimple-wrapped-${userData.year}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Failed to generate image:', error);
    }
    setIsDownloading(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
  };

  return (
    <Screen isActive={isActive} background="dark">
      <ScreenContent centered={false} className="py-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onPrevious}
              className="flex items-center gap-2 text-ws-fog hover:text-ws-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <p className="text-eyebrow uppercase tracking-wider text-ws-fog">
              Share Your Year
            </p>
          </div>

          <div
            ref={cardRef}
            className="bg-gradient-to-br from-ws-graphite to-ws-dune rounded-2xl p-6 mb-6 border border-ws-sand/30"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ws-sand flex items-center justify-center">
                <span className="text-lg font-bold text-ws-dune">W</span>
              </div>
              <div>
                <p className="text-xs text-ws-fog">Wealthsimple</p>
                <p className="text-sm font-semibold text-ws-white">Wrapped {userData.year}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center py-3 border-b border-ws-sand/30">
                <span className="text-sm text-ws-fog">Total Invested</span>
                <span className="text-lg font-bold text-ws-white tabular-nums">
                  ${userData.totalInvested.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-ws-sand/30">
                <span className="text-sm text-ws-fog">Portfolio Value</span>
                <span className="text-lg font-bold text-ws-white tabular-nums">
                  ${userData.portfolioValue.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-ws-sand/30">
                <span className="text-sm text-ws-fog">Return</span>
                <span className="text-lg font-bold text-ws-success tabular-nums">
                  +{userData.portfolioGainPercent}%
                </span>
              </div>

              <div className="flex justify-between items-center py-3">
                <span className="text-sm text-ws-fog">Top Stock</span>
                <span className="text-lg font-bold text-ws-copper">
                  {userData.topStock.ticker} (+{userData.topStock.gainPercent}%)
                </span>
              </div>
            </div>

            <div className="text-center pt-4 border-t border-ws-sand/30">
              <p className="text-xs text-ws-fog">
                {userData.name}'s {userData.year} in Investing
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="btn-primary w-full flex items-center justify-center gap-3"
            >
              <Download className="w-5 h-5" />
              {isDownloading ? 'Generating...' : 'Download Image'}
            </button>

            <button
              onClick={handleCopyLink}
              className="btn-secondary w-full flex items-center justify-center gap-3"
            >
              {isCopied ? (
                <>
                  <Check className="w-5 h-5" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Link
                </>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-ws-fog mt-6">
            Share your investing journey on social media!
          </p>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
