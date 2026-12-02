import { useEffect, useState } from "react";
import Slideshow from "./Slideshow.jsx";
import Loader from "./Loader.jsx";

const photos = [
  {
    src: `${import.meta.env.BASE_URL}photos/cover.jpg`,
    alt: "墙上的两张拍立得",
    fit: "contain",
    position: "center",
  },
  ...Array.from({ length: 81 }, (_, i) => ({
    src: `${import.meta.env.BASE_URL}photos/${String(i + 1).padStart(2, "0")}.jpg`,
    alt: `我们的合照 ${i + 1}`,
    fit: "cover",
    position: "center 32%",
  })),
];

export default function App() {
  const [phase, setPhase] = useState("loading");
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    let alive = true;
    const wait = new Promise((resolve) => {
      window.setTimeout(resolve, 1800);
    });
    const first = new Promise((resolve) => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve;
      image.src = photos[0].src;
    });
    Promise.all([wait, first]).then(() => {
      if (!alive) return;
      setPhase("leaving");
      window.setTimeout(() => {
        if (alive) setPhase("done");
      }, 320);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const node = document.getElementById("letter");
    if (!node) return undefined;
    if (node.scrollHeight <= node.clientHeight + 8) {
      setShowHint(false);
      return undefined;
    }
    function onScroll() {
      if (node.scrollTop > 16) setShowHint(false);
    }
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, [phase]);

  return (
    <div className="app">
      {phase !== "done" && <Loader leaving={phase === "leaving"} />}
      <Slideshow photos={photos} />
      <div className="letter-pane">
      <main className="letter" id="letter">
        <p className="kicker">For Carrie</p>
        <h1>对不起</h1>
        <p className="lede">我做了一件很错的事。我没有控制好情绪。</p>
        <p className={showHint ? "read-hint" : "read-hint hide"}>向下滑动，继续阅读</p>

        <p>事情很小。我却在大庭广众里爆炸，让你难堪，也让你觉得我很可怕。</p>
        <p>你说要结束。我一遍遍要求最后一次机会，你都没有动。你是对的。一个人已经害怕了，不该再被我追着答应。</p>

        <hr />

        <p>我很后悔，很后悔，后悔的是那几分钟，我把火发在你身上，让你感到非常委屈。</p>
        <p>那不是你太敏感，也不是我“只是太在乎”。是我失控了。失控的样子，伤的是你。</p>
        <p className="quiet">你觉得我恐怖。这句话我记下了。它是真的。</p>

        <hr />

        <p>这些照片会一张张放着，从第一张到最后一张。不是拿来求你，也不是要你看着它们内疚。</p>
        <p>只是想表达那些时候你靠得很近，是因为你觉得安全。而我把它弄丢了，照片里的事变不回来了。</p>
        <p>有些照片没有filter不要介意！</p>

        <hr />

        <p>所有口头承诺确实没有任何用处，但我相信这一次的教训，我会牢牢记住。</p>
        <p>如果以后火上来，我会学会控制，并理性的和你表达。</p>
        <p>我的情绪我自己处理。我想先把自己稳住，也希望你还愿意看看我有没有做到。</p>
        <p>我还是在乎你。如果还有以后，我会慢慢来。</p>
        <p>你不用马上回复，也不用马上决定。我想把可能留着。</p>
        <p>这页不是结束，也不想让它结束。你要是还想说话，我一定在。</p>
        
        <hr />
        <p>我可以错过任何人，但唯独不想错过你，错了可以改，但错过了真的什么都没有了。</p>
        <p className="last">Babe，我爱你</p>
        <a className="night" href="https://zuyu109.github.io/adventure/">走这条夜路</a>
      </main>
      </div>
    </div>
  );
}
