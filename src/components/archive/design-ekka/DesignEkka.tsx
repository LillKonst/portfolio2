import ekkaLogo from "../../../images/EKKA-visitkort-bak.png";
import ekkaVisitkort from "../../../images/EKKA-visitkort-foran.png";

export default function DesignEkka() {
  return (
    <div className="col-span-6 w-full h-full rounded-lg bg-customBlue-dark flex flex-col transition-transform duration-300 ease-out hover:scale-105">
      <div className="p-4 flex gap-6 w-full flex-col md:flex-row">
  <div className="w-full aspect-[5/3]">
    <img
      src={ekkaLogo}
      alt="Back of the EKKA Keramikk business card"
      className="w-full h-full object-cover rounded-lg"
    />
  </div>
  <div className="w-full aspect-[5/3]">
    <img
      src={ekkaVisitkort}
      alt="Front of the EKKA Keramikk business card"
      className="w-full h-full object-cover rounded-lg"
    />
  </div>
</div>
      <h4 className="text-customWhite p-2 px-5 text-2xl">LOGO: EKKA KERAMIKK</h4>
      <p className="text-customWhite px-5 py-1 flex-grow mb-3">
       Logo and business card design for a ceramic artist. Her love for tradition and ancient cultures inspired the use of runes in the logo. The symbol combines the runes for E, K, K and A, giving the artist a unique mark of her own. Designed in Figma. 
      </p>
      
    </div>
  );
}
