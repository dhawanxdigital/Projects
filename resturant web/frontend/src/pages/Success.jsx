import { Link } from 'react-router-dom';

export default function Success() {

  return (

    <main className="min-h-screen bg-[#FAF7F2] flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl border border-gray-100 p-10 text-center">

        {/* ICON */}

        <div className="w-28 h-28 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-8 animate-pulse">

          <i className="ri-check-line text-6xl text-green-500"></i>

        </div>

        {/* TITLE */}

        <h1 className="font-serif text-5xl font-bold text-brand-dark mb-5">
          Order Successful
        </h1>

        {/* DESCRIPTION */}

        <p className="text-gray-500 leading-relaxed mb-8">

          Your delicious order has been placed successfully.

          Our chefs are already preparing your meal.

          Estimated delivery time: 35-45 minutes.

        </p>

        {/* BUTTONS */}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            to="/menu"
            className="px-8 py-4 rounded-full bg-brand-orange text-white font-semibold hover:bg-orange-600 transition-all duration-300"
          >

            Order More

          </Link>

          <Link
            to="/"
            className="px-8 py-4 rounded-full border border-gray-300 text-brand-dark font-semibold hover:bg-gray-100 transition-all duration-300"
          >

            Back Home

          </Link>

        </div>

      </div>

    </main>

  );

}