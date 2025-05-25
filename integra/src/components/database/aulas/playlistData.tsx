import Video from "@/assets/Video.png";
import { PlaylistCard } from "./playlist";
export default function PlaylistData() {
  const playlists = [
    { image: Video, title: "Database", subtitle: "Privado", count: 15 },
    { image: Video, title: "Database", subtitle: "Privado", count: 1 },
    { image: Video, title: "Database", subtitle: "Privado", count: 2 },
    { image: Video, title: "Database", subtitle: "Privado", count: 3 },
    { image: Video, title: "Database", subtitle: "Privado", count: 4 },
  ];

  return (
    <div className="grid gap-3 w-80">
      {playlists.map((p, index) => (
        <PlaylistCard key={index} {...p} image={p.image.src} />
      ))}
    </div>
  );
}
