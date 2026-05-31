'use client';
import { useState } from 'react';
import { Phone, X, MapPin, MessageSquare, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/ui/Toast';

export default function SOSButton() {
  const [open, setOpen] = useState(false);
  const [triggered, setTriggered] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const { user } = useAppStore();
  const { success, info } = useToast();

  const handleSOS = () => {
    setTriggered(true);
    let count = 5;
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        success('SOS Alert Sent', 'Emergency contacts have been notified with your location');
        setOpen(false);
        setTriggered(false);
        setCountdown(5);
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setTriggered(false);
    setCountdown(5);
    info('SOS Cancelled', 'Emergency alert has been cancelled');
  };

  return (
    <>
      {/* SOS Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className={cn(
          'fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40',
          'w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-red-600',
          'flex items-center justify-center text-white font-bold text-xs',
          'shadow-[0_4px_20px_rgba(240,82,82,0.5)]',
          'animate-sos-pulse transition-transform hover:scale-110 active:scale-95'
        )}
        aria-label="Emergency SOS"
      >
        <div className="flex flex-col items-center">
          <Phone size={18} fill="white" />
          <span className="text-[9px] font-black mt-0.5">SOS</span>
        </div>
      </button>

      {/* SOS Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-red-900/60 backdrop-blur-sm" onClick={() => !triggered && setOpen(false)} />
          <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                  <AlertTriangle size={24} className="text-red-500" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900">Emergency SOS</h2>
                  <p className="text-sm text-gray-500">Get immediate help</p>
                </div>
              </div>
              {!triggered && (
                <button onClick={() => setOpen(false)} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400">
                  <X size={20} />
                </button>
              )}
            </div>

            {triggered ? (
              <div className="text-center py-4">
                <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <span className="text-4xl font-black text-red-500">{countdown}</span>
                </div>
                <p className="text-lg font-bold text-gray-800 mb-1">Sending SOS in {countdown}s</p>
                <p className="text-sm text-gray-500 mb-6">Your location and emergency contacts will be alerted</p>
                <button
                  onClick={cancelSOS}
                  className="w-full py-3.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-base hover:bg-gray-200 transition-colors"
                >
                  Cancel SOS
                </button>
              </div>
            ) : (
              <>
                {/* Emergency Contacts */}
                <div className="space-y-2 mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Quick Call</p>
                  {[
                    { label: 'Ambulance', number: '108', color: 'bg-red-50 text-red-600' },
                    { label: 'Emergency', number: '112', color: 'bg-orange-50 text-orange-600' },
                    { label: 'Police', number: '100', color: 'bg-blue-50 text-blue-600' },
                  ].map((contact) => (
                    <a
                      key={contact.number}
                      href={`tel:${contact.number}`}
                      className={cn(
                        'flex items-center justify-between p-3.5 rounded-xl transition-all hover:scale-[1.01]',
                        contact.color
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Phone size={16} />
                        <span className="font-bold">{contact.label}</span>
                      </div>
                      <span className="font-black text-lg">{contact.number}</span>
                    </a>
                  ))}
                </div>

                {/* Info */}
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl mb-5">
                  <MapPin size={16} className="text-blue-500 flex-shrink-0" />
                  <p className="text-xs text-blue-700 font-medium">Your location will be shared with emergency contacts</p>
                </div>

                {/* SOS Trigger */}
                <button
                  onClick={handleSOS}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-black text-lg shadow-[0_4px_20px_rgba(240,82,82,0.4)] hover:shadow-[0_6px_24px_rgba(240,82,82,0.5)] transition-all hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  🚨 Send SOS Alert
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">
                  Notifies {user?.emergencyContacts?.length ?? 0} emergency contacts
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
