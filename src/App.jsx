import { useState } from "react";

function AnimePage() {
  const [answer1, setAnswer1] = useState("");
  const [answer2, setAnswer2] = useState("");
  const [answer3, setAnswer3] = useState("");

  const [showSection2, setShowSection2] = useState(false);
  const [showSection3, setShowSection3] = useState(false);
  const [showSection4, setShowSection4] = useState(false);

  const checkAnswer1 = () => {
    if (answer1.toLowerCase().includes("japan")) {
      setShowSection2(true);
    } else {
      alert("Incorrect answer. Try again!");
    }
  };

  const checkAnswer2 = () => {
    if (answer2.toLowerCase().includes("frieren")) {
      setShowSection3(true);
    } else {
      alert("Incorrect answer. Try again!");
    }
  };

  const checkAnswer3 = () => {
    if (
      answer3.toLowerCase().includes("immortal") ||
      answer3.toLowerCase().includes("thousand")
    ) {
      setShowSection4(true);
    } else {
      alert("Incorrect answer. Try again!");
    }
  };

  return (
    <div>
      <h1>My Favorite Anime</h1>

      <h2>What is Anime?</h2>
      <p>
        Anime is a style of animation that originated in Japan. It has become
        popular around the world because of its unique art style, interesting
        stories, and memorable characters. Anime is known for a wide array of
        fantasy stories such as isekai, shonen, and slice of life.
      </p>

      <h3>Question 1</h3>
      <p>Where did anime originate?</p>

      <input
        type="text"
        value={answer1}
        onChange={(e) => setAnswer1(e.target.value)}
      />

      <button onClick={checkAnswer1}>Submit</button>

      {showSection2 && (
        <>
          <h2>My Favorite Anime: Frieren: Beyond Journey's End</h2>
          <p>
            Frieren: Beyond Journey's End follows Frieren, a powerful elf mage,
            as she reflects on her journey after defeating the demon king with
            her party. After the victory, the group splits up and goes their
            separate ways.
          </p>

          <h3>Question 2</h3>
          <p>What is the name of the anime?</p>

          <input
            type="text"
            value={answer2}
            onChange={(e) => setAnswer2(e.target.value)}
          />

          <button onClick={checkAnswer2}>Submit</button>
        </>
      )}

      {showSection3 && (
        <>
          <p>
            In this world, elves are a race that are nearly immortal and can
            live for thousands of years without aging after adulthood.
          </p>

          <h3>Question 3</h3>
          <p>What special trait do elves have?</p>

          <input
            type="text"
            value={answer3}
            onChange={(e) => setAnswer3(e.target.value)}
          />

          <button onClick={checkAnswer3}>Submit</button>
        </>
      )}

      {showSection4 && (
        <>
          <h2>Why I Like This Anime</h2>
          <p>
            I enjoy this anime because of its action, emotional storytelling,
            and worldbuilding. It keeps viewers engaged from beginning to end
            with meaningful character development.
          </p>
        </>
      )}
    </div>
  );
}

export default AnimePage;