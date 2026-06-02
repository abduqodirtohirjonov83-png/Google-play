import { useState, useEffect } from 'react';
import SubNavbar from '../components/SubNavbar';
import { useNavigate } from 'react-router-dom';

interface AppItem {
  id: number;
  title: string;
  thumbnail: string;
  category: string;
}

export default function Apps() {
  const [activeDevice, setActiveDevice] = useState<string>('Phone');
  const [apps, setApps] = useState<AppItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
useEffect(() => {
  fetch("https://www.cheapshark.com/api/1.0/deals")
    .then((res) => res.json())
    .then((data) => {
      const formatted = data.slice(0, 20).map((item: any) => ({
        id: item.dealID,
        title: item.title,
        thumbnail: item.thumb,
        category: "Game",
      }));

      setApps(formatted);
      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
      setLoading(false);
    });
}, []);
  function getBackupApps(device: string): AppItem[] {
    return [
    { id: 201, 
        title: `Chat Messenger for ${device}`, 
        thumbnail: "https://picsum.photos", 
        category: "Social" 
    },
    { id: 202, 
        title: `Photo Editor Pro (${device})`, 
        thumbnail: "https://picsum.photos", 
        category: "Design" 
    },
      { id: 203, 
        title: `Video Cutter - ${device}`, 
        thumbnail: "https://picsum.photos", 
        category: "Video" 
    },
    { id: 204, 
        title: `${device} Cloud Storage`, 
        thumbnail: "https://picsum.photos", 
        category: "Productivity" },
      { id: 205, title: `Music Stream for ${device}`, 
      thumbnail: "https://picsum.photos", 
      category: "Entertainment" 
    },
    { id: 206, 
        title: `Fitness Tracker (${device})`, 
        thumbnail: "https://picsum.photos", 
        category: "Health" 
    }
    ];
  }

  return (
    <div className="space-y-6">
      <SubNavbar activeDevice={activeDevice} onDeviceChange={setActiveDevice} />
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Popular Applications ({activeDevice})</h2>
        
        {loading ? (
          <div className="text-center py-20 text-sm font-medium text-gray-500">Dasturlar yuklanmoqda...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {apps.map(app => (
              <div
  key={app.id}
  onClick={() => navigate(`/app/${app.id}`)}
  className="group cursor-pointer min-w-[160px]"
>
  <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
    <img
      src={app.thumbnail}
      alt={app.title}
      className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  </div>

  <h3 className="mt-2 line-clamp-2 text-sm font-medium text-gray-900">
    {app.title}
  </h3>

  <p className="text-xs text-gray-500">{app.category}</p>

  <div className="mt-1 flex items-center gap-1 text-xs text-gray-600">
    <span>⭐️</span>
    <span>{(4 + Math.random()).toFixed(1)}</span>
  </div>
</div>
              // <div key={app.id} className="cursor-pointer group flex flex-col space-y-1">
              //   <div className="aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 shadow-2xs group-hover:shadow-xs transition-all">
              //     <img 
              //       src={app.thumbnail} 
              //       className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300" 
              //       alt={app.title} 
              //       onError={(e) => {
              //         (e.target as HTMLImageElement).src = `https://picsum.photos{app.id}`;
              //       }}
              //     />
              //   </div>
              //   <p className="text-xs font-medium text-gray-800 truncate px-0.5 pt-1">{app.title}</p>
              //   <p className="text-[10px] text-gray-400 px-0.5">{app.category}</p>
              // </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}