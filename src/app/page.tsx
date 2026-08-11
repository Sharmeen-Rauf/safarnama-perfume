import CinematicStoryEngine from "@/components/sections/CinematicStoryEngine";
import SignatureCollection from "@/components/sections/SignatureCollection";
import FragranceNotesExplorer from "@/components/sections/FragranceNotesExplorer";
import InstagramGallery from "@/components/sections/InstagramGallery";

export default function Home() {
  return (
    <div className="w-full relative overflow-hidden bg-[#070709]">
      <CinematicStoryEngine />
      <SignatureCollection />
      <FragranceNotesExplorer />
      <InstagramGallery />
    </div>
  );
}
