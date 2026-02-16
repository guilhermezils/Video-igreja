import React from "react";

/**
 * A built-in placeholder website design used when no screenshot is provided.
 * This renders as a tall "webpage" that can be scrolled through in the browser frame.
 */
export const PlaceholderWebsite: React.FC<{
  width: number;
  accentColor: string;
}> = ({ width, accentColor }) => {
  return (
    <div
      style={{
        width,
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          height: 800,
          background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}cc 100%)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Abstract shapes */}
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            top: -80,
            right: -60,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            bottom: -40,
            left: -40,
          }}
        />

        {/* Nav bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 30px",
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "white",
              fontFamily: "sans-serif",
            }}
          >
            Brand
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Home", "About", "Services", "Contact"].map((item) => (
              <div
                key={item}
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: "sans-serif",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: "white",
            fontFamily: "sans-serif",
            textAlign: "center",
            zIndex: 1,
          }}
        >
          Welcome to Our Website
        </div>
        <div
          style={{
            fontSize: 16,
            color: "rgba(255,255,255,0.85)",
            fontFamily: "sans-serif",
            marginTop: 16,
            textAlign: "center",
            maxWidth: 400,
            lineHeight: 1.6,
            zIndex: 1,
          }}
        >
          A beautiful, modern design crafted with care and attention to every
          detail.
        </div>
        <div
          style={{
            marginTop: 30,
            background: "white",
            color: accentColor,
            padding: "12px 32px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "sans-serif",
            zIndex: 1,
          }}
        >
          Get Started
        </div>
      </div>

      {/* Features Section */}
      <div
        style={{
          padding: "60px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#f9fafb",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "sans-serif",
            marginBottom: 40,
          }}
        >
          Our Services
        </div>
        <div
          style={{
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { title: "Web Design", icon: "🎨" },
            { title: "Development", icon: "💻" },
            { title: "SEO", icon: "📈" },
          ].map((service) => (
            <div
              key={service.title}
              style={{
                width: 200,
                padding: 30,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 32 }}>{service.icon}</div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#1a1a2e",
                  fontFamily: "sans-serif",
                }}
              >
                {service.title}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#666",
                  fontFamily: "sans-serif",
                  textAlign: "center",
                  lineHeight: 1.5,
                }}
              >
                Professional solutions tailored to your needs.
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Section */}
      <div
        style={{
          padding: "80px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "white",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "sans-serif",
            marginBottom: 40,
          }}
        >
          Our Work
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[accentColor, "#f59e0b", "#10b981", "#ef4444"].map((color, i) => (
            <div
              key={i}
              style={{
                width: 200,
                height: 150,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${color}40 0%, ${color}20 100%)`,
                border: `1px solid ${color}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 8,
                  background: `${color}60`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div
        style={{
          padding: "80px 30px",
          background: "#f9fafb",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "sans-serif",
            marginBottom: 40,
          }}
        >
          What Clients Say
        </div>
        <div
          style={{
            maxWidth: 480,
            background: "white",
            borderRadius: 16,
            padding: "40px 30px",
            boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 40,
              color: accentColor,
              marginBottom: 16,
            }}
          >
            &ldquo;
          </div>
          <div
            style={{
              fontSize: 15,
              color: "#555",
              fontFamily: "sans-serif",
              lineHeight: 1.8,
              fontStyle: "italic",
            }}
          >
            Working with this team was an incredible experience. They delivered a
            stunning website that exceeded all our expectations.
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 14,
              fontWeight: 600,
              color: "#1a1a2e",
              fontFamily: "sans-serif",
            }}
          >
            Maria Santos
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#999",
              fontFamily: "sans-serif",
            }}
          >
            CEO, TechCorp
          </div>
        </div>
      </div>

      {/* About Section */}
      <div
        style={{
          padding: "60px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "white",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "sans-serif",
            marginBottom: 20,
          }}
        >
          About Us
        </div>
        <div
          style={{
            maxWidth: 500,
            textAlign: "center",
            fontSize: 14,
            color: "#555",
            fontFamily: "sans-serif",
            lineHeight: 1.8,
          }}
        >
          We are a passionate team of designers and developers creating beautiful
          digital experiences. Every project is an opportunity to push boundaries
          and deliver excellence.
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 50,
            marginTop: 40,
          }}
        >
          {[
            { number: "150+", label: "Projects" },
            { number: "50+", label: "Clients" },
            { number: "5yr", label: "Experience" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: accentColor,
                  fontFamily: "sans-serif",
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#888",
                  fontFamily: "sans-serif",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div
        style={{
          height: 400,
          background: `linear-gradient(135deg, #1a1a2e 0%, ${accentColor}dd 100%)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "white",
            fontFamily: "sans-serif",
          }}
        >
          Ready to Start?
        </div>
        <div
          style={{
            background: "white",
            color: "#1a1a2e",
            padding: "12px 32px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "sans-serif",
          }}
        >
          Contact Us
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          height: 80,
          background: "#1a1a2e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.4)",
            fontFamily: "sans-serif",
          }}
        >
          © 2026 Brand. All rights reserved.
        </div>
      </div>
    </div>
  );
};
