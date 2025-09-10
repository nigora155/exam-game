import { useEffect, useState, useRef } from "react";

export default function App() {
  const [score, setScore] = useState(0);
  const [frogs, setFrogs] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [bgColor, setBgColor] = useState("bg-gray-800");

  const gameRef = useRef(null);

  const frogUrl = "/frog.png"; // ✅ берем из public/

  const colors = [
    "bg-gray-800",
    "bg-red-800",
    "bg-blue-800",
    "bg-green-800",
    "bg-purple-800",
    "bg-yellow-700",
    "bg-pink-800",
    "bg-indigo-800",
  ];

  useEffect(() => {
    let spawnInterval, timer, colorInterval;
    if (isPlaying) {
      setScore(0);
      setFrogs([]);
      setTimeLeft(30);

      // смена фона каждую секунду
      colorInterval = setInterval(() => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        setBgColor(randomColor);
      }, 1000);

      // спавн лягушек
      spawnInterval = setInterval(() => {
        if (!gameRef.current) return;

        const gameWidth = gameRef.current.clientWidth;
        const gameHeight = gameRef.current.clientHeight;

        const frogSize = 64; // размер PNG
        const id = Date.now();

        setFrogs((prev) => [
          ...prev,
          {
            id,
            x: Math.random() * (gameWidth - frogSize),
            y: Math.random() * (gameHeight - frogSize),
          },
        ]);

        // удаляем через 900мс
        setTimeout(() => {
          setFrogs((prev) => prev.filter((f) => f.id !== id));
        }, 900);
      }, 1000);

      // таймер
      timer = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 2) {
            clearInterval(spawnInterval);
            clearInterval(timer);
            clearInterval(colorInterval);
            setIsPlaying(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(spawnInterval);
      clearInterval(timer);
      clearInterval(colorInterval);
    };
  }, [isPlaying]);

  const handleClickFrog = (id) => {
    setScore((s) => s + 1);
    setFrogs((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gray-900 text-white">
      <div
        ref={gameRef}
        className={`relative w-[800px] h-[500px] border-4 border-green-500 overflow-hidden transition-colors duration-500 ${bgColor}`}
      >
        {/* Экран результата */}
        {!isPlaying && timeLeft !== 30 && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col justify-center items-center text-2xl">
            <p className="mb-4">Ваш результат: {score} баллов</p>
            <button
              className="px-6 py-3 bg-green-500 text-black rounded-xl font-bold hover:bg-green-400"
              onClick={() => setIsPlaying(true)}
            >
              Играть ещё раз
            </button>
          </div>
        )}

        {/* Стартовый экран */}
        {!isPlaying && timeLeft === 30 && (
          <div className="absolute inset-0 flex justify-center items-center">
            <button
              className="px-6 py-3 bg-green-500 text-black rounded-xl font-bold hover:bg-green-400"
              onClick={() => setIsPlaying(true)}
            >
              Играть
            </button>
          </div>
        )}

        {/* HUD */}
        {isPlaying && (
          <>
            <div className="absolute top-2 left-2 text-lg">Очки: {score}</div>
            <div className="absolute top-2 right-2 text-lg">Время: {timeLeft}</div>
          </>
        )}

        {/* Лягушки */}
        {frogs.map((frog) => (
          <img
            key={frog.id}
            src={frogUrl}
            alt="frog"
            className="absolute w-16 h-16 cursor-pointer select-none transition-transform duration-200 hover:scale-110"
            style={{ left: frog.x + "px", top: frog.y + "px" }}
            onClick={() => handleClickFrog(frog.id)}
          />
        ))}
      </div>
    </div>
  );
}
