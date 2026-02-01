import type { ReactNode } from 'react';
import { Signal, Wifi, Battery } from 'lucide-react';

interface PhoneMockupProps {
  children: ReactNode;
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="hidden md:flex items-center justify-center min-h-screen bg-gradient-to-br from-ws-graphite via-ws-dune to-ws-graphite p-8">
      <div className="relative">
        <div
          className="relative bg-ws-dune rounded-[50px] p-3 shadow-2xl"
          style={{
            width: '393px',
            boxShadow: '0 25px 50px -12px rgba(50, 48, 47, 0.5), 0 0 0 1px rgba(232, 224, 212, 0.15)'
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[34px] bg-ws-dune rounded-b-3xl z-20"
          />

          <div
            className="relative bg-ws-dune rounded-[38px] overflow-hidden"
            style={{ height: '852px' }}
          >
            <div className="absolute top-0 left-0 right-0 h-12 bg-ws-dune z-10 flex items-center justify-between px-8 pt-2">
              <span className="text-ws-white text-sm font-semibold">{currentTime}</span>
              <div className="flex items-center gap-1">
                <Signal className="w-4 h-4 text-ws-white" />
                <Wifi className="w-4 h-4 text-ws-white" />
                <Battery className="w-5 h-5 text-ws-white" />
              </div>
            </div>

            <div className="h-full overflow-hidden">
              {children}
            </div>

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-ws-white rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface MobileWrapperProps {
  children: ReactNode;
}

export function MobileWrapper({ children }: MobileWrapperProps) {
  return (
    <div className="md:hidden min-h-screen bg-ws-dune">
      {children}
    </div>
  );
}
