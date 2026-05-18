import { useState, useEffect } from "react";

// ── Female Cartoon Avatar ──────────────────────────────────────────────────────
function FemaleAvatar({ color, seed }) {
  const hairColors = ["#2C1810", "#8B4513", "#1a1a2e", "#800020", "#4a3728"];
  const skinColors = ["#FDBCB4", "#F1C27D", "#E8A87C", "#C68642", "#FFCBA4"];
  const hairC = hairColors[seed % hairColors.length];
  const skinC = skinColors[seed % skinColors.length];

  const hairs = [
    // Long straight
    <g key="f0">
      <ellipse cx="50" cy="26" rx="21" ry="22" fill={hairC} />
      <rect x="29" y="30" width="7" height="30" rx="3.5" fill={hairC} />
      <rect x="64" y="30" width="7" height="30" rx="3.5" fill={hairC} />
    </g>,
    // Bob
    <g key="f1">
      <ellipse cx="50" cy="26" rx="21" ry="20" fill={hairC} />
      <rect x="29" y="32" width="7" height="18" rx="3.5" fill={hairC} />
      <rect x="64" y="32" width="7" height="18" rx="3.5" fill={hairC} />
      <ellipse cx="50" cy="48" rx="21" ry="5" fill={hairC} />
    </g>,
    // Curly
    <g key="f2">
      <ellipse cx="50" cy="24" rx="22" ry="19" fill={hairC} />
      <circle cx="29" cy="33" r="7" fill={hairC} />
      <circle cx="71" cy="33" r="7" fill={hairC} />
      <circle cx="28" cy="44" r="6" fill={hairC} />
      <circle cx="72" cy="44" r="6" fill={hairC} />
    </g>,
  ];

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill={color + "22"} />
      {hairs[seed % hairs.length]}
      <rect x="43" y="57" width="14" height="13" rx="4" fill={skinC} />
      <ellipse cx="50" cy="43" rx="17" ry="19" fill={skinC} />
      {/* Eyes */}
      <ellipse cx="43" cy="40" rx="3" ry="3.5" fill="white" />
      <ellipse cx="57" cy="40" rx="3" ry="3.5" fill="white" />
      <circle cx="43" cy="41" r="2" fill="#1a1a2e" />
      <circle cx="57" cy="41" r="2" fill="#1a1a2e" />
      <circle cx="44" cy="40" r="0.7" fill="white" />
      <circle cx="58" cy="40" r="0.7" fill="white" />
      {/* Lashes */}
      <path d="M40 37.5 Q43 35.5 46 37.5" stroke={hairColors[seed % hairColors.length]} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M54 37.5 Q57 35.5 60 37.5" stroke={hairColors[seed % hairColors.length]} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="50" cy="46.5" rx="1.8" ry="1.2" fill={skinC} stroke="#d4956a" strokeWidth="0.7" />
      {/* Lips */}
      <path d="M45 51 Q50 55 55 51" stroke="#d44f7a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M45 51 Q50 49 55 51" stroke="#e8708a" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="37" cy="47" rx="4" ry="2.5" fill="#FF9999" opacity="0.35" />
      <ellipse cx="63" cy="47" rx="4" ry="2.5" fill="#FF9999" opacity="0.35" />
      {/* Body */}
      <path d="M26 100 Q28 72 50 70 Q72 72 74 100 Z" fill={color + "99"} />
      <path d="M42 70 Q50 75 58 70" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  );
}

// ── Male Cartoon Avatar ────────────────────────────────────────────────────────
function MaleAvatar({ color, seed }) {
  const hairColors = ["#1a1a2e", "#2C1810", "#4a4a4a", "#8B4513", "#000"];
  const skinColors = ["#FDBCB4", "#F1C27D", "#E8A87C", "#C68642", "#FFCBA4"];
  const hairC = hairColors[seed % hairColors.length];
  const skinC = skinColors[seed % skinColors.length];

  const hairs = [
    // Side part
    <g key="m0">
      <ellipse cx="50" cy="23" rx="20" ry="15" fill={hairC} />
      <path d="M30 23 Q45 17 70 21 L68 28 Q50 24 32 30 Z" fill={hairC} />
    </g>,
    // Buzz cut
    <g key="m1">
      <ellipse cx="50" cy="24" rx="19" ry="13" fill={hairC} />
    </g>,
    // Wavy top
    <g key="m2">
      <ellipse cx="50" cy="22" rx="21" ry="16" fill={hairC} />
      <path d="M29 26 Q36 22 43 26 Q50 22 57 26 Q64 22 71 26 L69 32 Q50 27 31 32 Z" fill={hairC} />
    </g>,
  ];

  const beards = [
    <path key="bd0" d="M33 52 Q33 65 50 67 Q67 65 67 52 Q60 59 50 60 Q40 59 33 52" fill={hairC} opacity="0.8" />,
    <ellipse key="bd1" cx="50" cy="55" rx="13" ry="5" fill={hairC} opacity="0.3" />,
    null,
  ];

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill={color + "22"} />
      {hairs[seed % hairs.length]}
      <rect x="43" y="57" width="14" height="13" rx="3" fill={skinC} />
      <ellipse cx="50" cy="43" rx="18" ry="20" fill={skinC} />
      {beards[seed % beards.length]}
      {/* Eyes */}
      <ellipse cx="43" cy="40" rx="3" ry="3.5" fill="white" />
      <ellipse cx="57" cy="40" rx="3" ry="3.5" fill="white" />
      <circle cx="43" cy="41" r="2" fill="#1a1a2e" />
      <circle cx="57" cy="41" r="2" fill="#1a1a2e" />
      <circle cx="44" cy="40" r="0.7" fill="white" />
      <circle cx="58" cy="40" r="0.7" fill="white" />
      {/* Bold eyebrows */}
      <path d="M39 36.5 Q43 34.5 47 36.5" stroke={hairC} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M53 36.5 Q57 34.5 61 36.5" stroke={hairC} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <path d="M48 45 Q50 49 52 45" stroke="#b07850" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Mouth */}
      <path d="M44 53 Q50 57 56 53" stroke="#8B4040" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Body */}
      <path d="M24 100 Q26 72 50 70 Q74 72 76 100 Z" fill={color + "99"} />
      {/* Collar */}
      <path d="M44 70 L50 76 L56 70" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  );
}

// ── Profile Data ───────────────────────────────────────────────────────────────
const initialProfiles = [
  { id: 1, name: "Hiba Shaukat", bio: "UI/UX Designer crafting pixel-perfect experiences. Coffee enthusiast & design thinker.",       gender: "female", color: "#FF6B9D", role: "Design Lead",      isFollowed: false },
  { id: 2, name: "Omar Farooq",  bio: "Full-stack engineer obsessed with clean code, scalable systems, and late-night debugging.",      gender: "male",   color: "#6C63FF", role: "Senior Engineer",  isFollowed: false },
  { id: 3, name: "Talha Raza",   bio: "Product manager bridging the gap between user needs and engineering reality. Strategy first.",   gender: "male",   color: "#00D4AA", role: "Product Manager",  isFollowed: true  },
  { id: 4, name: "Aisha Malik",  bio: "Data scientist turning raw numbers into compelling stories. ML enthusiast & researcher.",        gender: "female", color: "#FFB347", role: "Data Scientist",   isFollowed: false },
  { id: 5, name: "Bilal Khan",   bio: "DevOps wizard automating everything in sight. Cloud-native advocate & open source contributor.", gender: "male",   color: "#FF4757", role: "DevOps Engineer",  isFollowed: false },
  { id: 6, name: "Zara Ahmed",   bio: "Frontend developer with a passion for accessibility and delightful micro-interactions.",        gender: "female", color: "#2ED573", role: "Frontend Dev",     isFollowed: true  },
];

// ── ProfileCard Component ──────────────────────────────────────────────────────
function ProfileCard({ profile, onToggleFollow, isDark }) {
  const [ripple, setRipple] = useState(false);

  const handleFollow = () => {
    setRipple(true);
    setTimeout(() => setRipple(false), 400);
    onToggleFollow(profile.id);
  };

  return (
    <div style={{
      background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)",
      border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.07)",
      borderRadius: "20px", padding: "24px 20px",
      display: "flex", flexDirection: "column", gap: "14px",
      backdropFilter: "blur(12px)",
      boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.4)" : "0 8px 32px rgba(0,0,0,0.08)",
      transition: "all 0.3s ease", position: "relative", overflow: "hidden",
    }}>

      {/* Accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "3px",
        background: profile.color, opacity: profile.isFollowed ? 1 : 0.3,
        transition: "opacity 0.3s ease",
      }} />

      {/* Avatar + Name Row */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>

        {/* Avatar */}
        <div style={{ position: "relative", flexShrink: 0, width: "72px", height: "72px" }}>
          <div style={{
            width: "72px", height: "72px", borderRadius: "50%",
            border: `3px solid ${profile.color}`,
            boxShadow: `0 4px 20px ${profile.color}55`,
            overflow: "hidden",
          }}>
            {profile.gender === "female"
              ? <FemaleAvatar color={profile.color} seed={profile.id} />
              : <MaleAvatar  color={profile.color} seed={profile.id} />
            }
          </div>
          {/* ♀ ♂ badge */}
          <div style={{
            position: "absolute", bottom: 0, right: 0,
            width: "22px", height: "22px", borderRadius: "50%",
            background: profile.gender === "female" ? "#FF6B9D" : "#4A90E2",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "11px", fontWeight: "bold", color: "white",
            border: "2px solid white", boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          }}>
            {profile.gender === "female" ? "♀" : "♂"}
          </div>
        </div>

        {/* Name & Role */}
        <div>
          <div style={{
            fontFamily: "'Syne', sans-serif", fontWeight: "700", fontSize: "17px",
            color: isDark ? "#F0EEE9" : "#1a1a2e", letterSpacing: "-0.3px",
          }}>
            {profile.name}
          </div>
          <div style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
            color: profile.color, fontWeight: "600", marginTop: "2px",
            textTransform: "uppercase", letterSpacing: "0.8px",
          }}>
            {profile.role}
          </div>
        </div>
      </div>

      {/* Bio */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "13px", lineHeight: "1.6",
        color: isDark ? "rgba(240,238,233,0.6)" : "rgba(26,26,46,0.6)", margin: 0,
      }}>
        {profile.bio}
      </p>

      {/* Follow Button */}
      <button onClick={handleFollow} style={{
        padding: "10px 0", borderRadius: "12px",
        border: profile.isFollowed ? `1.5px solid ${profile.color}55` : "none",
        background: profile.isFollowed ? "transparent" : `linear-gradient(135deg, ${profile.color}cc, ${profile.color})`,
        color: profile.isFollowed ? profile.color : "#fff",
        fontFamily: "'Syne', sans-serif", fontWeight: "700", fontSize: "13px",
        letterSpacing: "0.5px", cursor: "pointer", transition: "all 0.25s ease",
        transform: ripple ? "scale(0.97)" : "scale(1)", width: "100%",
      }}>
        {profile.isFollowed ? "✓ Following" : "+ Follow"}
      </button>
    </div>
  );
}

// ── App Component ──────────────────────────────────────────────────────────────
export default function App() {
  const [profiles, setProfiles]       = useState(initialProfiles);
  const [isDark, setIsDark]           = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const followed = profiles.filter((p) => p.isFollowed).map((p) => p.name);
    console.log("📊 Currently following:", followed);
  }, [profiles]);

  const toggleFollow = (id) =>
    setProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFollowed: !p.isFollowed } : p))
    );

  const filteredProfiles = profiles.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const followedCount = profiles.filter((p) => p.isFollowed).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.3); border-radius: 3px; }
        input::placeholder { color: inherit; opacity: 0.4; }
        input:focus { outline: none; }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: isDark
          ? "radial-gradient(ellipse at 20% 20%, #1a0533 0%, #0d0d1a 50%, #001a0d 100%)"
          : "radial-gradient(ellipse at 20% 20%, #f0e8ff 0%, #f5f5ff 50%, #e8fff5 100%)",
        transition: "background 0.4s ease",
        padding: "40px 20px 60px",
      }}>

        {/* Header */}
        <div style={{
          maxWidth: "760px", margin: "0 auto 40px",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: "16px",
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: "800",
              fontSize: "clamp(26px, 5vw, 38px)",
              color: isDark ? "#F0EEE9" : "#1a1a2e",
              letterSpacing: "-1px", lineHeight: 1.1,
            }}>
              Team Profiles
            </h1>
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "14px",
              color: isDark ? "rgba(240,238,233,0.45)" : "rgba(26,26,46,0.5)",
              marginTop: "6px",
            }}>
              {followedCount} of {profiles.length} people followed
            </p>
          </div>

          <button onClick={() => setIsDark((d) => !d)} style={{
            padding: "10px 20px", borderRadius: "50px",
            border: isDark ? "1.5px solid rgba(255,255,255,0.12)" : "1.5px solid rgba(0,0,0,0.12)",
            background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
            color: isDark ? "#F0EEE9" : "#1a1a2e",
            fontFamily: "'Syne', sans-serif", fontWeight: "600", fontSize: "13px",
            cursor: "pointer", transition: "all 0.25s ease",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span style={{ fontSize: "16px" }}>{isDark ? "☀️" : "🌙"}</span>
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Search */}
        <div style={{ maxWidth: "760px", margin: "0 auto 32px" }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <span style={{ position: "absolute", left: "16px", fontSize: "16px", opacity: 0.4 }}>🔍</span>
            <input
              type="text" placeholder="Search by name..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%", padding: "14px 16px 14px 46px",
                borderRadius: "14px",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
                background: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)",
                color: isDark ? "#F0EEE9" : "#1a1a2e",
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px",
                backdropFilter: "blur(8px)", transition: "all 0.3s ease",
              }}
            />
          </div>
        </div>

        {/* Grid */}
        <div style={{
          maxWidth: "760px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
        }}>
          {filteredProfiles.length > 0 ? (
            filteredProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} onToggleFollow={toggleFollow} isDark={isDark} />
            ))
          ) : (
            <div style={{
              gridColumn: "1/-1", textAlign: "center", padding: "60px 0",
              fontFamily: "'DM Sans', sans-serif",
              color: isDark ? "rgba(240,238,233,0.3)" : "rgba(26,26,46,0.3)",
              fontSize: "15px",
            }}>
              No profiles found for "{searchQuery}"
            </div>
          )}
        </div>

        <p style={{
          textAlign: "center", marginTop: "48px",
          fontFamily: "'DM Sans', sans-serif", fontSize: "12px",
          color: isDark ? "rgba(240,238,233,0.2)" : "rgba(26,26,46,0.25)",
        }}>
          Props & State Demo · React Learning Task
        </p>
      </div>
    </>
  );
}