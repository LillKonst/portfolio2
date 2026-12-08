import spor17Img from "../../../images/spor17.png";

export default function Spor17Card() {
  return (
    <div className="col-span-6 lg:col-span-3 w-full h-full rounded-lg bg-customBlue-dark flex flex-col transition-transform duration-300 ease-out hover:scale-105">
      <div className="p-4">
        <div className="rounded-lg w-full aspect-w-5 aspect-h-3 ">
          <img
            src={spor17Img}
            alt="a screenshot of the Spor 17 website"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
      <h4 className="text-customWhite p-2 px-5 text-2xl">SPOR17.NO</h4>
      <p className="text-customWhite px-5 py-1 flex-grow"> 
          My own online store selling Christmas and birthday cards. I built the frontend with React, TypeScript and Tailwind CSS, using Shopify as a headless backend for products and checkout.
          Customers can browse products, add them to the cart and complete their purchase through Shopify's secure checkout. Orders are printed and shipped through Gelato. All products are illustrated by me using Figma.
          The site also includes store information and a contact form.
      </p>
      <div className="flex gap-4 p-3 mt-auto">
        <a
          href="https://github.com/LillKonst/spor17"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 flex justify-center items-center bg-customBlue text-customWhite rounded-md gap-2 text-center transition-transform duration-300 hover:scale-105"
        >
          GITHUB
        </a>
        <a
          href="https://spor17.no"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 flex justify-center items-center bg-customBlue text-customWhite rounded-md gap-2 text-center transition-transform duration-300 hover:scale-105"
        >
          NETLIFY
        </a>
      </div>
    </div>
  );
}