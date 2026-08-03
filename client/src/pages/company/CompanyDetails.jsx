import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function CompanyDetails() {

  const { id } = useParams();

  const token = localStorage.getItem("token");

  const [company, setCompany] = useState(null);

  useEffect(() => {

  if (id) {
    fetchCompany();
  }

}, [id]);

const fetchCompany = async () => {

  try {

    const res = await axios.get(

      `http://localhost:5000/api/placement/companies/${id}`,

      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

    );

    setCompany(res.data);

  } catch (err) {

    console.log(err);

  }

};

  if (!company) {

    return (
      <div className="text-center mt-20">
        Loading...
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        <img
          src={
            company.logo ||
            "https://placehold.co/1200x350"
          }
          alt={company.name}
          className="w-full h-72 object-cover"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold">

            {company.name}

          </h1>

          <p className="mt-4 text-gray-600">

            {company.description}

          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>

              <h3 className="font-bold">

                Industry

              </h3>

              <p>{company.industry}</p>

            </div>

            <div>

              <h3 className="font-bold">

                Location

              </h3>

              <p>{company.location}</p>

            </div>

            <div>

              <h3 className="font-bold">

                Founded

              </h3>

              <p>{company.founded}</p>

            </div>

            <div>

              <h3 className="font-bold">

                Company Size

              </h3>

              <p>{company.size}</p>

            </div>

            <div>

              <h3 className="font-bold">

                Website

              </h3>

              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600"
              >
                {company.website}
              </a>

            </div>

            <div>

              <h3 className="font-bold">

                Email

              </h3>

              <p>{company.email}</p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default CompanyDetails;