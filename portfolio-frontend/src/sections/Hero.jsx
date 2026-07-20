import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/common/Reveal";
import bannerVideo from "../assets/anjaneyulu-banner-video.mp4";

export default function Hero() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  // Turn sound on as early as the browser allows: try immediately, and
  // otherwise unmute on the first user interaction (scroll/click/tap/key).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const enableSound = () => {
      v.muted = false;
      v.play().then(() => setMuted(false)).catch(() => {});
    };

    // Attempt right away (succeeds on sites the browser already trusts)
    enableSound();

    const events = ["pointerdown", "touchstart", "keydown", "scroll", "wheel"];
    const onFirst = () => {
      enableSound();
      events.forEach((e) => window.removeEventListener(e, onFirst));
    };
    events.forEach((e) =>
      window.addEventListener(e, onFirst, { once: true, passive: true })
    );

    return () => events.forEach((e) => window.removeEventListener(e, onFirst));
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <section
      id="home"
      className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-black"
    >
      {/* BLURRED BACKDROP (fills space, no black bars) */}
      <video
        src={bannerVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.45]"
      />

      {/* FULL VIDEO — UNCROPPED */}
      <video
        ref={videoRef}
        src={bannerVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-label="Anjaneyulu Ravi showreel"
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* CINEMATIC SCRIMS (legibility, no borders) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

      {/* MINIMAL CONTENT */}
      <Container>
        <div className="relative z-10 flex h-[92vh] min-h-[560px] flex-col justify-end pb-24 sm:pb-28">
          <Reveal>
            <p className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brand-300 sm:text-sm sm:tracking-[0.35em]">
              Full&nbsp;Stack&nbsp;Developer &nbsp;·&nbsp; AI&nbsp;Enthusiast
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl xl:text-8xl">
              Anjaneyulu{" "}
              <span className="bg-gradient-to-r from-brand-300 via-white to-brand-200 bg-clip-text text-transparent">
                Ravi
              </span>
            </h1>
          </Reveal>
        </div>
      </Container>

      {/* SOUND TOGGLE */}
      <button
        onClick={toggleSound}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="group absolute bottom-7 right-7 z-20 flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-medium text-white/90 backdrop-blur-md transition hover:bg-white/20"
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        <span className="hidden sm:inline">{muted ? "Tap for sound" : "Sound on"}</span>
      </button>

      {/* SCROLL CUE */}
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/70 transition hover:text-white"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-white/80" />
        </span>
      </a>
    </section>
  );
}
