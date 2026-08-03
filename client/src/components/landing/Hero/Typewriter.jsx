import { useEffect, useState } from "react";

const words = [
  "Students",
  "Teachers",
  "Mentors",
  "Alumni",
  "Recruiters",
];

function Typewriter() {

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setIndex((prev) => (prev + 1) % words.length);

    }, 1800);

    return () => clearInterval(interval);

  }, []);

  return (

    <span className="text-blue-600">

      {words[index]}

    </span>

  );

}

export default Typewriter;