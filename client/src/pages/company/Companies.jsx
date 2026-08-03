import { useEffect, useState } from "react";
import { getCompanies } from "../../services/placementApi";
import CompanyCard from "../../components/company/CompanyCard";

function Companies() {

  const token = localStorage.getItem("token");

  const [companies, setCompanies] = useState([]);

  useEffect(() => {

    loadCompanies();

  }, []);

  const loadCompanies = async () => {

    try {

      const res = await getCompanies(token);

      setCompanies(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">

        Companies

      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {

          companies.map(company => (

            <CompanyCard
              key={company._id}
              company={company}
            />

          ))

        }

      </div>

    </div>

  );

}

export default Companies;