// Animated SVG stick figures for each exercise
// Each returns an SVG element with CSS-driven keyframe animations

export function PushUpSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Push-Up exercise animation"
    >
      <title>Push-Up exercise animation</title>
      <line
        x1="10"
        y1="120"
        x2="140"
        y2="120"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <g
        style={{
          transformOrigin: "75px 95px",
          animation: "pushup 1.4s ease-in-out infinite",
        }}
      >
        <circle
          cx="115"
          cy="75"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="105"
          y1="82"
          x2="45"
          y2="100"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="95"
          y1="86"
          x2="95"
          y2="115"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="60"
          y1="96"
          x2="60"
          y2="117"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="45"
          y1="100"
          x2="30"
          y2="119"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="45"
          y1="100"
          x2="50"
          y2="119"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function SquatSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Squat exercise animation"
    >
      <title>Squat exercise animation</title>
      <line
        x1="10"
        y1="125"
        x2="140"
        y2="125"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <g
        style={{
          transformOrigin: "75px 90px",
          animation: "squat 1.4s ease-in-out infinite",
        }}
      >
        <circle
          cx="75"
          cy="42"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="52"
          x2="75"
          y2="80"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="60"
          x2="50"
          y2="72"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="60"
          x2="100"
          y2="72"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="80"
          x2="55"
          y2="100"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="80"
          x2="95"
          y2="100"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="55"
          y1="100"
          x2="45"
          y2="124"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="95"
          y1="100"
          x2="105"
          y2="124"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function JumpingJackSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Jumping Jack exercise animation"
    >
      <title>Jumping Jack exercise animation</title>
      <line
        x1="10"
        y1="130"
        x2="140"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="75"
        cy="30"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="40"
        x2="75"
        y2="85"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "75px 55px",
          animation: "jj-arms 0.9s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="55"
          x2="40"
          y2="72"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 55px",
          animation: "jj-arms 0.9s ease-in-out infinite reverse",
        }}
      >
        <line
          x1="75"
          y1="55"
          x2="110"
          y2="72"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 85px",
          animation: "jj-legs 0.9s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="85"
          x2="50"
          y2="115"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="50"
          y1="115"
          x2="42"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 85px",
          animation: "jj-legs 0.9s ease-in-out infinite reverse",
        }}
      >
        <line
          x1="75"
          y1="85"
          x2="100"
          y2="115"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="100"
          y1="115"
          x2="108"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function LungeSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Lunge exercise animation"
    >
      <title>Lunge exercise animation</title>
      <line
        x1="10"
        y1="130"
        x2="140"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="75"
        cy="32"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="42"
        x2="75"
        y2="85"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="60"
        x2="55"
        y2="75"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="60"
        x2="95"
        y2="75"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "75px 85px",
          animation: "lunge-leg 1.2s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="85"
          x2="100"
          y2="110"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="100"
          y1="110"
          x2="110"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 85px",
          animation: "lunge-leg 1.2s ease-in-out infinite reverse",
        }}
      >
        <line
          x1="75"
          y1="85"
          x2="52"
          y2="110"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="52"
          y1="110"
          x2="42"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function BurpeeSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Burpee exercise animation"
    >
      <title>Burpee exercise animation</title>
      <line
        x1="10"
        y1="128"
        x2="140"
        y2="128"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <g
        style={{
          transformOrigin: "75px 90px",
          animation: "burpee 2.2s ease-in-out infinite",
        }}
      >
        <circle
          cx="75"
          cy="28"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="38"
          x2="75"
          y2="82"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="55"
          x2="52"
          y2="68"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="55"
          x2="98"
          y2="68"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="82"
          x2="58"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="82"
          x2="92"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="58"
          y1="108"
          x2="52"
          y2="127"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="92"
          y1="108"
          x2="98"
          y2="127"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function PlankSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Plank exercise animation"
    >
      <title>Plank exercise animation</title>
      <line
        x1="10"
        y1="110"
        x2="140"
        y2="110"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <g
        style={{
          transformOrigin: "75px 88px",
          animation: "plank-pulse 2s ease-in-out infinite",
        }}
      >
        <circle
          cx="120"
          cy="68"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="110"
          y1="76"
          x2="40"
          y2="88"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="100"
          y1="80"
          x2="100"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="65"
          y1="86"
          x2="65"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="40"
          y1="88"
          x2="25"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="40"
          y1="88"
          x2="45"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function BicepCurlSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Bicep Curl exercise animation"
    >
      <title>Bicep Curl exercise animation</title>
      <line
        x1="10"
        y1="130"
        x2="140"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="75"
        cy="28"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="38"
        x2="75"
        y2="90"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="55"
        x2="95"
        y2="70"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="95"
        y1="70"
        x2="105"
        y2="88"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="55"
        x2="55"
        y2="70"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "55px 70px",
          animation: "curl-arm 1.2s ease-in-out infinite",
        }}
      >
        <line
          x1="55"
          y1="70"
          x2="45"
          y2="88"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <circle cx="42" cy="91" r="4" fill="#f36a1f" opacity="0.8" />
      </g>
      <line
        x1="75"
        y1="90"
        x2="60"
        y2="115"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="90"
        x2="90"
        y2="115"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="60"
        y1="115"
        x2="55"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="90"
        y1="115"
        x2="95"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function DeadliftSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Deadlift exercise animation"
    >
      <title>Deadlift exercise animation</title>
      <line
        x1="10"
        y1="128"
        x2="140"
        y2="128"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <rect
        x="30"
        y="118"
        width="90"
        height="6"
        rx="3"
        fill="#f36a1f"
        opacity="0.5"
      />
      <circle
        cx="32"
        cy="121"
        r="8"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.6"
      />
      <circle
        cx="118"
        cy="121"
        r="8"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.6"
      />
      <g
        style={{
          transformOrigin: "75px 95px",
          animation: "deadlift-body 1.6s ease-in-out infinite",
        }}
      >
        <circle
          cx="75"
          cy="28"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="38"
          x2="75"
          y2="90"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="58"
          x2="55"
          y2="80"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="58"
          x2="95"
          y2="80"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <line
        x1="75"
        y1="90"
        x2="60"
        y2="118"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="90"
        x2="90"
        y2="118"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function MountainClimberSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Mountain Climber exercise animation"
    >
      <title>Mountain Climber exercise animation</title>
      <line
        x1="10"
        y1="115"
        x2="140"
        y2="115"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="120"
        cy="62"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="110"
        y1="70"
        x2="45"
        y2="82"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="100"
        y1="74"
        x2="100"
        y2="112"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="68"
        y1="80"
        x2="68"
        y2="112"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "45px 82px",
          animation: "mountain-leg-front 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="45"
          y1="82"
          x2="35"
          y2="105"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="35"
          y1="105"
          x2="28"
          y2="114"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "45px 82px",
          animation: "mountain-leg-back 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="45"
          y1="82"
          x2="22"
          y2="100"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="22"
          y1="100"
          x2="12"
          y2="114"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function HighKneesSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="High Knees exercise animation"
    >
      <title>High Knees exercise animation</title>
      <line
        x1="10"
        y1="130"
        x2="140"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="75"
        cy="28"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="38"
        x2="75"
        y2="88"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "75px 58px",
          animation: "high-knee-left 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="58"
          x2="52"
          y2="75"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="52"
          y1="75"
          x2="45"
          y2="90"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 58px",
          animation: "high-knee-right 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="58"
          x2="98"
          y2="75"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="98"
          y1="75"
          x2="105"
          y2="90"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 88px",
          animation: "high-knee-left 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="88"
          x2="62"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="62"
          y1="108"
          x2="58"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 88px",
          animation: "high-knee-right 0.7s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="88"
          x2="88"
          y2="108"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="88"
          y1="108"
          x2="92"
          y2="130"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function TricepDipSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Tricep Dip exercise animation"
    >
      <title>Tricep Dip exercise animation</title>
      <rect
        x="20"
        y="60"
        width="8"
        height="60"
        rx="2"
        fill="#f36a1f"
        opacity="0.3"
      />
      <rect
        x="122"
        y="60"
        width="8"
        height="60"
        rx="2"
        fill="#f36a1f"
        opacity="0.3"
      />
      <line
        x1="10"
        y1="120"
        x2="140"
        y2="120"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <g
        style={{
          transformOrigin: "75px 75px",
          animation: "tricep-dip 1.3s ease-in-out infinite",
        }}
      >
        <circle
          cx="75"
          cy="28"
          r="10"
          fill="none"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="38"
          x2="75"
          y2="82"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="55"
          x2="28"
          y2="62"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="28"
          y1="62"
          x2="28"
          y2="85"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="55"
          x2="122"
          y2="62"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="122"
          y1="62"
          x2="122"
          y2="85"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="82"
          x2="62"
          y2="105"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="75"
          y1="82"
          x2="88"
          y2="105"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="62"
          y1="105"
          x2="58"
          y2="118"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="88"
          y1="105"
          x2="92"
          y2="118"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function ShoulderPressSVG() {
  return (
    <svg
      viewBox="0 0 150 150"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="Shoulder Press exercise animation"
    >
      <title>Shoulder Press exercise animation</title>
      <line
        x1="10"
        y1="130"
        x2="140"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2"
        opacity="0.4"
      />
      <circle
        cx="75"
        cy="30"
        r="10"
        fill="none"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="40"
        x2="75"
        y2="90"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <g
        style={{
          transformOrigin: "75px 58px",
          animation: "shoulder-press 1.2s ease-in-out infinite",
        }}
      >
        <line
          x1="75"
          y1="58"
          x2="50"
          y2="68"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="50"
          y1="68"
          x2="38"
          y2="50"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <rect
          x="30"
          y="44"
          width="14"
          height="8"
          rx="2"
          fill="#f36a1f"
          opacity="0.7"
        />
      </g>
      <g
        style={{
          transformOrigin: "75px 58px",
          animation: "shoulder-press 1.2s ease-in-out infinite reverse",
        }}
      >
        <line
          x1="75"
          y1="58"
          x2="100"
          y2="68"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <line
          x1="100"
          y1="68"
          x2="112"
          y2="50"
          stroke="#f36a1f"
          strokeWidth="2.5"
        />
        <rect
          x="106"
          y="44"
          width="14"
          height="8"
          rx="2"
          fill="#f36a1f"
          opacity="0.7"
        />
      </g>
      <line
        x1="75"
        y1="90"
        x2="60"
        y2="115"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="75"
        y1="90"
        x2="90"
        y2="115"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="60"
        y1="115"
        x2="55"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
      <line
        x1="90"
        y1="115"
        x2="95"
        y2="130"
        stroke="#f36a1f"
        strokeWidth="2.5"
      />
    </svg>
  );
}
