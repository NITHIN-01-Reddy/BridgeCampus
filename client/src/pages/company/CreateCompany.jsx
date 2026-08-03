import CompanyForm from "../../components/company/CompanyForm";

function CreateCompany() {

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8">

          Register New Company

        </h1>

        <CompanyForm />

      </div>

    </div>

  );

}

export default CreateCompany;