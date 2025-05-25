import VideoCard from "@/components/database/aulas/aulas";
import PlaylistData from "@/components/database/aulas/playlistData";

import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import Link from "next/link";

export default function Aulas() {
  return (
    <div>
      <Header showAvatar={true} />

      <div className="">
        <div className="flex gap-40 mt-20">
          <div className="mt-8 mb-6 flex ">
            <Link href={"/Database/Curso"}>
              <Button className="bg-[#00008b] text-white hover:bg-blue-800 w-16 h-10 rounded-none">
                <Undo2 />
              </Button>
            </Link>
          </div>
          <div className="flex gap-4 ml-60">
            <div className="flex mt-8 mb-8">
              <VideoCard />
            </div>

            <div className="flex px-3 mt-8 mb-8 ">
              <PlaylistData />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
