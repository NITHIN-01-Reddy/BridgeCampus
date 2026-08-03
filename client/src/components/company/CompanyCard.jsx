import { Link } from "react-router-dom";

function CompanyCard({ company }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

      <img
        src={
          company.logo ||
          "https://placehold.co/600x300?text=Company"
        }
        alt={company.name}
        className="w-full h-44 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {company.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {company.industry}
        </p>

        <p className="text-sm mt-2">
          📍 {company.location}
        </p>

        <Link
          to={`/placement/company/${company._id}`}
          className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default CompanyCard;