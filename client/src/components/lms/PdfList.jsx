import React from "react";

function PdfList({ pdfs }) {

  return (

    <div>

      <h2 className="text-2xl font-bold mb-5">

        Course Notes

      </h2>

      <div className="space-y-4">

        {pdfs?.map((pdf, index) => (

          <div
            key={index}
            className="bg-gray-100 rounded-lg p-4 flex justify-between items-center"
          >

            <div>

              <h3 className="font-semibold">

                {pdf.title}

              </h3>

            </div>

            <a
              href={pdf.url}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >

              Open PDF

            </a>

          </div>

        ))}

      </div>

    </div>

  );

}

export default PdfList;