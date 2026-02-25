import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Error() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden p-8">
      {/* Theme Toggle - Top Right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div
          className="absolute w-[300px] h-[300px] -top-24 -left-24 rounded-full animate-float"
          style={{ backgroundColor: "var(--primary)", opacity: 0.1 }}
        ></div>
        <div
          className="absolute w-[400px] h-[400px] -bottom-36 -right-36 rounded-full animate-float-delayed"
          style={{ backgroundColor: "var(--secondary)", opacity: 0.15 }}
        ></div>
        <div
          className="absolute w-[200px] h-[200px] top-1/2 right-[10%] rounded-full animate-float-slow"
          style={{ backgroundColor: "var(--primary)", opacity: 0.12 }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-foreground max-w-2xl animate-fade-in-up">
        {/* Error Icon */}
        <div
          className="w-20 h-20 mx-auto mb-8"
          style={{
            color: "var(--primary)",
            animation: "errorBounce 1.5s ease-in-out infinite",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-lg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M12 8V12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="16" r="1" fill="currentColor" />
          </svg>
        </div>

        <style>{`
          @keyframes errorBounce {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-30px);
            }
          }
        `}</style>

        {/* 404 Code */}
        <h1
          className="text-8xl md:text-9xl font-black mb-4 tracking-tight"
          style={{ color: "var(--primary)" }}
        >
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
          Page Not Found
        </h2>

        {/* Message */}
        <p className="text-lg md:text-xl mb-6 text-muted-foreground leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* URL Display */}
        <div className="mb-8">
          <code className="inline-block bg-card border border-border px-4 py-2 rounded-lg text-sm md:text-base text-foreground font-mono shadow-sm">
            {window.location.pathname}
          </code>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-base uppercase tracking-wider shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105"
          >
            Go Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-semibold text-base uppercase tracking-wider border-2 border-border hover:bg-accent transform hover:-translate-y-1 transition-all duration-300"
          >
            Go Back
          </button>
        </div>

        {/* Countdown */}
        <p className="text-sm md:text-base text-muted-foreground">
          Redirecting to home in{" "}
          <span
            className="font-bold text-lg"
            style={{ color: "var(--primary)" }}
          >
            {countdown}
          </span>{" "}
          seconds...
        </p>
      </div>
    </div>
  );
}
