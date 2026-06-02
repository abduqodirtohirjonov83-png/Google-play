import { useState, useEffect } from 'react';
import SubNavbar from '../components/SubNavbar';

interface Game {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  rating: number;
}

export default function Games() {
  const [activeDevice, setActiveDevice] = useState<string>('Windows');
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    
    let category = 'laptops';
    if (activeDevice === 'Phone') category = 'smartphones';
    if (activeDevice === 'Tablet') category = 'tablets';
    if (activeDevice === 'Watch' || activeDevice === 'XR headset') category = 'mobile-accessories';

    fetch(`https://dummyjson.com/products/category/${category}?limit=6`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.products && data.products.length > 0) {
          const formatted = data.products.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            thumbnail: item.thumbnail,
            rating: item.rating
          }));
          setGames(formatted);
        } else {
          setGames(getBackupGames(activeDevice));
        }
        setLoading(false);
      })
      .catch(() => {
        setGames(getBackupGames(activeDevice));
        setLoading(false);
      });
  }, [activeDevice]);

  function getBackupGames(device: string): Game[] {
    return [
      { 
        id: 101,
        title: `${device} Shadow Fighter`,
        description: "Epic action ninja game optimized for your device",
        thumbnail:"https://picsum.photos/300/300", 
        rating: 4.6 
    },
      { 
        id: 102, 
        title: `Cyber Racing: ${device}`, 
        description: "High speed futuristic racing tracks", thumbnail: "https://picsum.photos", 
        rating: 4.8 
    },
      { id: 103, 
        title: `Legends of ${device}`, 
        description: "Open world fantasy RPG with massive battles", thumbnail: "https://picsum.photos", 
        rating: 4.3 
    },
      { id: 104,
        title: `${device} Strike Force`, 
        description: "Tactical shooter game with intense multiplayer", 
        thumbnail: "https://picsum.photos", 
        rating: 4.5 
    },
      { id: 105, 
        title: `Pixel Sandbox - ${device}`, 
        description: "Build, craft and explore boundless pixelated worlds", 
        thumbnail: "https://picsum.photos", 
        rating: 4.7 
    },
      { id: 106, 
        title: `Brain Puzzle Pro (${device})`, 
        description: "Tricky puzzles to challenge your mind daily", 
        thumbnail: "https://picsum.photos", 
        rating: 4.4 
    }
    ];
  }

  return (
    <div className="space-y-6">
      <SubNavbar activeDevice={activeDevice} onDeviceChange={setActiveDevice} />
      
      {loading ? (
        <div className="text-center py-20 text-sm font-medium text-gray-500">O'yinlar yuklanmoqda...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.slice(0, 3).map((game) => (
              <div key={game.id} className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-gray-950 group cursor-pointer shadow-sm border border-gray-100">
                <img 
                  src={game.thumbnail} 
                  alt={game.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-102 transition-transform duration-300" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos{game.id}`;
                  }}
                />
                <span className="absolute top-4 left-4 bg-black/60 text-white text-[10px] font-medium px-2 py-0.5 rounded">Coming soon</span>
                <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent">
                  <h3 className="text-white text-base font-bold mb-1 truncate">{game.title}</h3>
                  <p className="text-gray-300 text-xs mb-4 line-clamp-1">{game.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white text-xs font-semibold truncate max-w-[150px]">{game.title}</p>
                      <p className="text-gray-400 text-[10px]">★ {game.rating} • Free</p>
                    </div>
                    <button className="bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm transition-all">Pre-register</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recommended for you ({activeDevice})</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {games.map((game) => (
                <div key={game.id} className="flex flex-col space-y-1.5 cursor-pointer group">
                  <div className="aspect-square bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-2xs group-hover:shadow-xs transition-all">
                    <img 
                      src={game.thumbnail} 
                      alt={game.title} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://picsum.photos{game.id}`;
                      }}
                    />
                  </div>
                  <p className="text-xs font-medium text-gray-800 truncate px-0.5">{game.title}</p>
                  <p className="text-[10px] text-gray-400 px-0.5">Rating: ★ {game.rating}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}