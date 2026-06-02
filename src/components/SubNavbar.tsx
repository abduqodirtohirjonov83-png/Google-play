import { Laptop, Smartphone, Tablet, Tv, Monitor, Watch, HardDrive } from 'lucide-react';

interface SubNavbarProps {
  activeDevice: string;
  onDeviceChange: (name: string) => void;
}

export default function SubNavbar({ activeDevice, onDeviceChange }: SubNavbarProps) {
  const devices = [
    { name: 'Windows', icon: Laptop },
    { name: 'Phone', icon: Smartphone },
    { name: 'Tablet', icon: Tablet },
    { name: 'TV', icon: Tv },
    { name: 'Chromebook', icon: Monitor },
    { name: 'Watch', icon: Watch },
    { name: 'XR headset', icon: HardDrive },
  ];

  return (
    <div className="flex items-center space-x-3 overflow-x-auto py-4 scrollbar-none">
      {devices.map((device) => {
        const Icon = device.icon;
        const isSelected = activeDevice === device.name;
        return (
          <button
            key={device.name}
            onClick={() => onDeviceChange(device.name)}
            className={`flex items-center space-x-2 px-4 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap transition-all cursor-pointer
              ${isSelected 
                ? 'bg-green-50 border-green-500 text-green-700 font-semibold ring-1 ring-green-500' 
                : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{device.name}</span>
          </button>
        );
      })}
    </div>
  );
}
