import React from "react";

function FeedImages({ images }) {

  if (!images || images.length === 0) return null;

  if (images.length === 1) {

    return (

      <img

        src={images[0]}

        alt="post"

        className="rounded-xl mt-5 w-full max-h-[500px] object-cover"

      />

    );

  }

  return (

    <div className="grid grid-cols-2 gap-3 mt-5">

      {

        images.map((img,index)=>(

          <img

            key={index}

            src={img}

            alt="post"

            className="rounded-xl h-64 w-full object-cover"

          />

        ))

      }

    </div>

  );

}

export default FeedImages;