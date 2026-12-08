import hortenImg from "../../../images/hort1-skjermbilde.png";

export default function Spor17Card() {
  return (
    <div className="col-span-6 lg:col-span-3 w-full h-full rounded-lg bg-customBlue-dark flex flex-col transition-transform duration-300 ease-out hover:scale-105">
      <div className="p-4">
        <div className="rounded-lg w-full aspect-w-5 aspect-h-3 ">
          <img
            src={hortenImg}
            alt="a screenshot of the Hort1.no website"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
      <h4 className="text-customWhite p-2 px-5 text-2xl">HORT1.NO</h4>
      <p className="text-customWhite px-5 py-1 flex-grow">
        A landing page for Hort1 AS, built to showcase their electric bike. The
        site presents the product, promotes their pop-up shop and makes it easy
        for interested customers to get in touch. Built with React, TypeScript
        and Tailwind CSS, using text and images provided by the client. I also
        connected the domain and set up the contact form to send enquiries
        directly to the business owners email.
      </p>
      <div className="flex gap-4 p-3 mt-auto">
        <a
          href="https://github.com/LillKonst/hort1-greenline"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 flex justify-center items-center bg-customBlue text-customWhite rounded-md gap-2 text-center transition-transform duration-300 hover:scale-105"
        >
          GITHUB
        </a>
        <a
          href="https://hort1.no"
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
