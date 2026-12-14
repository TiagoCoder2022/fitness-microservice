import React, { useContext } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { motion } from "framer-motion";
import {
  Settings,
  Trophy,
  Target,
  Calendar,
  ChevronRight,
  LogOut,
  Award,
  Star,
  Flame,
} from "lucide-react";
import GradientBg from "../components/effects/GradientBg";

const menuItems = [
  { label: "My Goals", icon: Target, subtitle: "3 active goals" },
  { label: "Achievements", icon: Trophy, subtitle: "12 badges earned" },
  { label: "Workout History", icon: Calendar, subtitle: "48 workouts logged" },
  { label: "Settings", icon: Settings, subtitle: "Preferences & account" },
];

const achievements = [
  { icon: Award, label: "First 5K", color: "#FF9100" },
  { icon: Star, label: "7-Day Streak", color: "#4CC9F0" },
  { icon: Flame, label: "100 Workouts", color: "#52B788" },
];

const Profile: React.FC = () => {
  const { logOut, idToken } = useContext(AuthContext);

  const handleSignOut = () =>
    logOut(
      undefined,
      undefined,
      idToken ? { id_token_hint: idToken } : undefined,
    );

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100dvh",
        overflow: "hidden",
        paddingTop: "80px",
        paddingBottom: "100px",
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      <GradientBg />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #A0E8AF 0%, #89C2D9 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
              boxShadow: "0 10px 30px rgba(137, 194, 217, 0.3)",
            }}
          >
            <span
              style={{
                fontSize: "32px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              A
            </span>
          </div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#2B2D42",
              marginBottom: "4px",
            }}
          >
            Alex Johnson
          </h1>
          <p style={{ fontSize: "14px", color: "#6C757D" }}>
            Member since Jan 2025
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {[
            { label: "Workouts", value: "48" },
            { label: "Calories", value: "24.5k" },
            { label: "Streak", value: "7 days" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card"
              style={{
                flex: 1,
                padding: "16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#2B2D42",
                  fontFamily: "'Space Mono', monospace",
                  marginBottom: "4px",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6C757D",
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ marginBottom: "24px" }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#2B2D42",
              marginBottom: "16px",
            }}
          >
            Achievements
          </h2>
          <div
            style={{
              display: "flex",
              gap: "12px",
              overflowX: "auto",
              paddingBottom: "8px",
            }}
          >
            {achievements.map((ach, index) => (
              <motion.div
                key={ach.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                style={{
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  padding: "16px 20px",
                  borderRadius: "24px",
                  background: `${ach.color}15`,
                  minWidth: "100px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: `${ach.color}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ach.icon size={22} color={ach.color} strokeWidth={1.5} />
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#2B2D42",
                  }}
                >
                  {ach.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: "flex", flexDirection: "column", gap: "8px" }}
        >
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card"
              style={{
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                width: "100%",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "14px",
                  background: "rgba(137, 194, 217, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <item.icon size={20} color="#89C2D9" strokeWidth={1.5} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#2B2D42",
                    marginBottom: "2px",
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: "12px", color: "#6C757D" }}>
                  {item.subtitle}
                </div>
              </div>
              <ChevronRight size={18} color="#6C757D" />
            </motion.button>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.button
          onClick={handleSignOut}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            marginTop: "24px",
            width: "100%",
            padding: "16px",
            borderRadius: "20px",
            border: "1px solid rgba(255, 107, 107, 0.3)",
            background: "rgba(255, 107, 107, 0.08)",
            color: "#FF6B6B",
            fontSize: "15px",
            fontWeight: 600,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <LogOut size={18} />
          Sign Out
        </motion.button>
      </div>
    </div>
  );
};

export default Profile;
