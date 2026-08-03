import React from "react";

function VideoList({ videos }) {

  return (

    <div>

      <h2 className="text-2xl font-bold mb-5">

        Course Videos

      </h2>

      <div className="space-y-4">

        {videos?.map((video, index) => (

          <div
            key={index}
            className="bg-gray-100 rounded-lg p-4 flex justify-between items-center"
          >

            <div>

              <h3 className="font-semibold">

                {video.title}

              </h3>

            </div>

            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="bg-red-600 text-white px-4 py-2 rounded"
            >

              Watch

            </a>

          </div>

        ))}

      </div>

    </div>

  );

}

export default VideoList;