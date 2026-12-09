const KEY='the-good-plate-favorites-v1';
export function readFavorites(){try{const value=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(value)?value:[]}catch(error){console.warn('Cannot read saved foods',error);return []}}
export function toggleFavorite(id){const saved=readFavorites();const next=saved.includes(id)?saved.filter(item=>item!==id):[...saved,id];try{localStorage.setItem(KEY,JSON.stringify(next))}catch(error){console.warn('Favorites could not be saved',error)}return next}
