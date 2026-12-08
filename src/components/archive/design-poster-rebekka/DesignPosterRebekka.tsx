import posterPortrait from "../../../images/rebekka-plakat-liggende.png";
import posterLandscape from "../../../images/rebekka-plakat-stående.png";

export default function DesignPoster() {
  return (
    <div className="col-span-6 w-full h-full rounded-lg bg-customBlue-dark flex flex-col transition-transform duration-300 ease-out hover:scale-105">
  <div className="p-4 flex flex-col md:flex-row gap-6 w-full items-center sm:items-start">
  <div className="w-2/3 sm:w-auto sm:min-w-0 sm:basis-0 sm:grow-[0.5625] aspect-[1080/1920]">
    <img
      src={posterLandscape}
      alt="Exhibition poster in portrait format"
      className="w-full h-full object-cover rounded-lg"
    />
  </div>
  <div className="w-full sm:w-auto sm:min-w-0 sm:basis-0 sm:grow-[1.7708] aspect-[1360/768]">
    <img
      src={posterPortrait}
      alt="Exhibition poster in landscape format"
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

</div>
      <h4 className="text-customWhite p-2 px-5 text-2xl">Poster: "Du ser ut som meg"</h4>
      <p className="text-customWhite px-5 py-1 flex-grow mb-3">
       Poster design for an artist's exhibition of painted faces, all marked by paint dripping down the canvas. I used one of the artist's paintings as the background and added black lines to emphasise the dripping effect. This also created a calm enough surface for the text to stay readable. Designed in Figma.
      </p>
      
    </div>
  );
}
