import { useState } from "react";

const screens = {
  customer: [
    {
      title: "Home / Book a Ride",
      id: "home",
      render: () => (
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", height: 580, display: "flex", flexDirection: "column" }}>
          {/* Status Bar */}
          <div style={{ background: "#0A2540", padding: "8px 20px", display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 11 }}>
            <span>9:41</span>
            <span style={{ letterSpacing: 2 }}>●●●● WiFi 🔋</span>
          </div>
          {/* Header */}
          <div style={{ background: "#0A2540", padding: "16px 20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: "#7DC4E0", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" }}>Welcome back</div>
                <div style={{ color: "#fff", fontSize: 22, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Sarah Johnson</div>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: 20, background: "#7DC4E0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "#0A2540" }}>SJ</div>
            </div>
          </div>
          {/* Booking Card */}
          <div style={{ padding: "20px", flex: 1, background: "#F5F7FA" }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0A2540", marginBottom: 16 }}>Book a Ride</div>
              {/* Pickup */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#F5F7FA", borderRadius: 10, marginBottom: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: "#22C55E" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#94A3B8" }}>PICKUP</div>
                  <div style={{ fontSize: 14, color: "#0A2540", fontWeight: 500 }}>4030 Wake Forest Rd, Raleigh</div>
                </div>
              </div>
              {/* Dotted line */}
              <div style={{ marginLeft: 18, borderLeft: "2px dashed #D1D5DB", height: 16 }} />
              {/* Dropoff */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#F5F7FA", borderRadius: 10, marginBottom: 16 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: "#EF4444" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#94A3B8" }}>DROP-OFF</div>
                  <div style={{ fontSize: 14, color: "#0A2540", fontWeight: 500 }}>Duke Health Center, Durham</div>
                </div>
              </div>
              {/* Date/Time */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <div style={{ flex: 1, padding: "10px 12px", background: "#F5F7FA", borderRadius: 8 }}>
                  <div style={{ fontSize: 10, color: "#94A3B8" }}>DATE</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#0A2540" }}>Jun 10, 2026</div>
                </div>
                <div style={{ flex: 1, padding: "10px 12px", background: "#F5F7FA", borderRadius: 8 }}>
                  <div style={{ fontSize: 10, color: "#94A3B8" }}>TIME</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#0A2540" }}>2:30 PM</div>
                </div>
              </div>
              {/* Vehicle Type */}
              <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Vehicle Type</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[
                  { type: "Standard", price: "$35", active: false },
                  { type: "Wheelchair", price: "$55", active: true },
                  { type: "Stretcher", price: "$85", active: false },
                ].map((v, i) => (
                  <div key={i} style={{
                    flex: 1, padding: "10px 8px", borderRadius: 10, textAlign: "center",
                    background: v.active ? "#0A2540" : "#F5F7FA",
                    color: v.active ? "#fff" : "#0A2540",
                    border: v.active ? "none" : "1px solid #E2E8F0",
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{v.type}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2, color: v.active ? "#7DC4E0" : "#0A2540" }}>{v.price}</div>
                  </div>
                ))}
              </div>
              {/* CTA */}
              <div style={{
                background: "linear-gradient(135deg, #0A2540 0%, #1E4D6E 100%)",
                color: "#fff", textAlign: "center", padding: "14px", borderRadius: 12,
                fontSize: 15, fontWeight: 700, cursor: "pointer"
              }}>
                Get Instant Quote →
              </div>
            </div>
          </div>
          {/* Bottom Nav */}
          <div style={{ display: "flex", borderTop: "1px solid #E2E8F0", background: "#fff" }}>
            {["🏠 Home", "📋 Rides", "💬 Chat", "👤 Profile"].map((item, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", padding: "10px 0", fontSize: 10, color: i === 0 ? "#0A2540" : "#94A3B8", fontWeight: i === 0 ? 700 : 400 }}>{item}</div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Live Tracking",
      id: "tracking",
      render: () => (
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", height: 580, display: "flex", flexDirection: "column" }}>
          <div style={{ background: "#0A2540", padding: "8px 20px", display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 11 }}>
            <span>9:41</span><span>●●●● WiFi 🔋</span>
          </div>
          <div style={{ background: "#0A2540", padding: "12px 20px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "#fff", fontSize: 18 }}>←</span>
            <span style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>Live Tracking</span>
          </div>
          {/* Map Area */}
          <div style={{ flex: 1, background: "#E8EEF4", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.3 }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} style={{ position: "absolute", top: `${i * 14}%`, left: 0, right: 0, height: 1, background: "#94A3B8" }} />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ position: "absolute", left: `${i * 20}%`, top: 0, bottom: 0, width: 1, background: "#94A3B8" }} />
              ))}
            </div>
            {/* Route line */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <path d="M80,200 Q150,150 180,120 Q210,90 250,100 Q290,110 300,80" stroke="#0A2540" strokeWidth="3" fill="none" strokeDasharray="8,4" />
            </svg>
            {/* Driver marker */}
            <div style={{ position: "absolute", top: 170, left: 130, background: "#0A2540", color: "#fff", width: 36, height: 36, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>🚐</div>
            {/* Destination marker */}
            <div style={{ position: "absolute", top: 55, left: 278, background: "#EF4444", color: "#fff", width: 28, height: 28, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, boxShadow: "0 4px 12px rgba(239,68,68,0.4)" }}>📍</div>
            {/* ETA Badge */}
            <div style={{ position: "absolute", top: 15, right: 15, background: "#fff", borderRadius: 12, padding: "10px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              <div style={{ fontSize: 10, color: "#94A3B8" }}>ARRIVING IN</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0A2540" }}>8 min</div>
            </div>
          </div>
          {/* Driver Card */}
          <div style={{ padding: 16, background: "#fff", borderTop: "1px solid #E2E8F0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 24, background: "#0A2540", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>MR</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0A2540" }}>Marcus Robinson</div>
                <div style={{ fontSize: 12, color: "#94A3B8" }}>Ford Transit • MG-1042 • ⭐ 4.9</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 18, background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center" }}>📞</div>
                <div style={{ width: 36, height: 36, borderRadius: 18, background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center" }}>💬</div>
              </div>
            </div>
            {/* Status Steps */}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
              {["Confirmed", "En Route", "Arrived", "In Transit", "Complete"].map((s, i) => (
                <div key={i} style={{ textAlign: "center", flex: 1 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 10, margin: "0 auto 4px", background: i <= 1 ? "#22C55E" : "#E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff" }}>{i <= 1 ? "✓" : ""}</div>
                  <div style={{ fontSize: 9, color: i <= 1 ? "#0A2540" : "#94A3B8" }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ],
  driver: [
    {
      title: "Trip Queue",
      id: "queue",
      render: () => (
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", height: 580, display: "flex", flexDirection: "column" }}>
          <div style={{ background: "#0A2540", padding: "8px 20px", display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 11 }}>
            <span>9:41</span><span>●●●● WiFi 🔋</span>
          </div>
          <div style={{ background: "#0A2540", padding: "16px 20px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: "#7DC4E0", fontSize: 11 }}>DRIVER PORTAL</div>
                <div style={{ color: "#fff", fontSize: 20, fontWeight: 700 }}>Marcus Robinson</div>
              </div>
              <div style={{ background: "#22C55E", color: "#fff", fontSize: 11, padding: "4px 12px", borderRadius: 20, fontWeight: 600 }}>● ONLINE</div>
            </div>
            {/* Stats */}
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              {[
                { label: "Today", value: "6 trips" },
                { label: "Earnings", value: "$284" },
                { label: "Rating", value: "⭐ 4.9" },
              ].map((s, i) => (
                <div key={i} style={{ flex: 1, background: "rgba(125,196,224,0.15)", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
                  <div style={{ fontSize: 9, color: "#7DC4E0" }}>{s.label}</div>
                  <div style={{ fontSize: 14, color: "#fff", fontWeight: 700 }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Trip Queue */}
          <div style={{ flex: 1, padding: 16, background: "#F5F7FA", overflowY: "auto" }}>
            <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>UPCOMING TRIPS</div>
            {[
              { time: "2:30 PM", patient: "Sarah Johnson", from: "4030 Wake Forest Rd", to: "Duke Health Center", type: "Wheelchair", fare: "$55", status: "NEXT", color: "#EF4444" },
              { time: "4:00 PM", patient: "Robert Chen", from: "112 Elm St, Cary", to: "WakeMed Hospital", type: "Standard", fare: "$35", status: "UPCOMING", color: "#F59E0B" },
              { time: "5:30 PM", patient: "Maria Garcia", from: "Rex Hospital", to: "225 Pine Dr, Apex", type: "Standard", fare: "$42", status: "UPCOMING", color: "#F59E0B" },
            ].map((trip, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 14, marginBottom: 10, borderLeft: `4px solid ${trip.color}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0A2540" }}>{trip.time} — {trip.patient}</div>
                  <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 10, background: trip.status === "NEXT" ? "#FEE2E2" : "#FEF3C7", color: trip.color, fontWeight: 700 }}>{trip.status}</span>
                </div>
                <div style={{ fontSize: 11, color: "#64748B", marginBottom: 4 }}>📍 {trip.from}</div>
                <div style={{ fontSize: 11, color: "#64748B", marginBottom: 8 }}>🏥 {trip.to}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "#94A3B8" }}>{trip.type} Vehicle</span>
                  <span style={{ fontSize: 15, fontWeight: 800, color: "#0A2540" }}>{trip.fare}</span>
                </div>
                {i === 0 && (
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <div style={{ flex: 1, background: "#0A2540", color: "#fff", textAlign: "center", padding: "10px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Start Navigation →</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Bottom Nav */}
          <div style={{ display: "flex", borderTop: "1px solid #E2E8F0", background: "#fff" }}>
            {["📋 Trips", "🗺️ Map", "💰 Earnings", "⚙️ Settings"].map((item, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", padding: "10px 0", fontSize: 10, color: i === 0 ? "#0A2540" : "#94A3B8", fontWeight: i === 0 ? 700 : 400 }}>{item}</div>
            ))}
          </div>
        </div>
      ),
    },
  ],
  admin: [
    {
      title: "Dispatch Dashboard",
      id: "dashboard",
      render: () => (
        <div style={{ background: "#F5F7FA", borderRadius: 12, overflow: "hidden", height: 580, display: "flex", flexDirection: "column" }}>
          {/* Top Bar */}
          <div style={{ background: "#0A2540", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: "#7DC4E0", fontSize: 18, fontWeight: 800 }}>MedGo</span>
              <span style={{ color: "#fff", fontSize: 13 }}>Admin Dashboard</span>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ color: "#94A3B8", fontSize: 12 }}>🔔 3</span>
              <span style={{ color: "#fff", fontSize: 12 }}>Karla Hunt</span>
            </div>
          </div>
          {/* Nav */}
          <div style={{ background: "#fff", padding: "0 20px", display: "flex", gap: 0, borderBottom: "1px solid #E2E8F0" }}>
            {["Dashboard", "Bookings", "Drivers", "Customers", "Analytics", "Settings"].map((n, i) => (
              <div key={i} style={{ padding: "10px 14px", fontSize: 12, color: i === 0 ? "#0A2540" : "#94A3B8", borderBottom: i === 0 ? "2px solid #0A2540" : "2px solid transparent", fontWeight: i === 0 ? 600 : 400, cursor: "pointer" }}>{n}</div>
            ))}
          </div>
          <div style={{ flex: 1, padding: 16, overflowY: "auto" }}>
            {/* Stats Row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
              {[
                { label: "Active Rides", value: "12", change: "+3 from yesterday", color: "#22C55E" },
                { label: "Today's Revenue", value: "$1,847", change: "+18% vs avg", color: "#22C55E" },
                { label: "Available Drivers", value: "8/14", change: "6 on trip", color: "#F59E0B" },
                { label: "Pending Bookings", value: "5", change: "2 need assignment", color: "#EF4444" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "12px 14px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                  <div style={{ fontSize: 10, color: "#94A3B8", marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0A2540" }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: s.color }}>{s.change}</div>
                </div>
              ))}
            </div>
            {/* Two Column Layout */}
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12 }}>
              {/* Live Map */}
              <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div style={{ padding: "10px 14px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0A2540" }}>Live Fleet Map</span>
                  <span style={{ fontSize: 10, color: "#22C55E" }}>● 12 active</span>
                </div>
                <div style={{ background: "#E8EEF4", height: 200, position: "relative" }}>
                  {[
                    { top: 30, left: 60, status: "active" }, { top: 80, left: 140, status: "active" },
                    { top: 50, left: 220, status: "idle" }, { top: 120, left: 90, status: "active" },
                    { top: 100, left: 260, status: "active" }, { top: 150, left: 180, status: "idle" },
                  ].map((d, i) => (
                    <div key={i} style={{
                      position: "absolute", top: d.top, left: d.left,
                      width: 18, height: 18, borderRadius: 9,
                      background: d.status === "active" ? "#0A2540" : "#94A3B8",
                      border: "2px solid #fff", boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 8, color: "#fff"
                    }}>🚐</div>
                  ))}
                </div>
              </div>
              {/* AI Dispatch */}
              <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div style={{ padding: "10px 14px", borderBottom: "1px solid #E2E8F0" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0A2540" }}>🤖 AI Dispatch</span>
                </div>
                <div style={{ padding: 12 }}>
                  {[
                    { patient: "James Lee", driver: "Driver #5 (0.8mi)", confidence: "94%", time: "2 min" },
                    { patient: "Ann Park", driver: "Driver #2 (1.2mi)", confidence: "87%", time: "5 min" },
                  ].map((r, i) => (
                    <div key={i} style={{ padding: "10px 0", borderBottom: i < 1 ? "1px solid #F1F5F9" : "none" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#0A2540" }}>{r.patient}</div>
                      <div style={{ fontSize: 10, color: "#64748B", margin: "3px 0" }}>Best: {r.driver}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 10, color: "#22C55E" }}>Match: {r.confidence}</span>
                        <div style={{ display: "flex", gap: 4 }}>
                          <span style={{ fontSize: 10, background: "#0A2540", color: "#fff", padding: "3px 8px", borderRadius: 6, cursor: "pointer" }}>Assign</span>
                          <span style={{ fontSize: 10, background: "#F1F5F9", color: "#64748B", padding: "3px 8px", borderRadius: 6, cursor: "pointer" }}>Manual</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Recent Bookings Table */}
            <div style={{ background: "#fff", borderRadius: 10, marginTop: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ padding: "10px 14px", borderBottom: "1px solid #E2E8F0" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0A2540" }}>Recent Bookings</span>
              </div>
              <table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC" }}>
                    {["ID", "Patient", "Pickup", "Status", "Driver", "Fare"].map((h, i) => (
                      <td key={i} style={{ padding: "8px 10px", color: "#94A3B8", fontWeight: 600, fontSize: 10 }}>{h}</td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "#1042", patient: "Sarah Johnson", pickup: "2:30 PM", status: "In Transit", driver: "Marcus R.", fare: "$55", statusColor: "#22C55E" },
                    { id: "#1041", patient: "Robert Chen", pickup: "4:00 PM", status: "Assigned", driver: "Lisa T.", fare: "$35", statusColor: "#3B82F6" },
                    { id: "#1040", patient: "Maria Garcia", pickup: "5:30 PM", status: "Pending", driver: "—", fare: "$42", statusColor: "#F59E0B" },
                  ].map((b, i) => (
                    <tr key={i} style={{ borderTop: "1px solid #F1F5F9" }}>
                      <td style={{ padding: "8px 10px", fontWeight: 600, color: "#0A2540" }}>{b.id}</td>
                      <td style={{ padding: "8px 10px", color: "#334155" }}>{b.patient}</td>
                      <td style={{ padding: "8px 10px", color: "#64748B" }}>{b.pickup}</td>
                      <td style={{ padding: "8px 10px" }}><span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: `${b.statusColor}15`, color: b.statusColor, fontWeight: 600 }}>{b.status}</span></td>
                      <td style={{ padding: "8px 10px", color: "#64748B" }}>{b.driver}</td>
                      <td style={{ padding: "8px 10px", fontWeight: 700, color: "#0A2540" }}>{b.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
  ],
};

export default function MedGoWireframes() {
  const [activeSection, setActiveSection] = useState("customer");
  const [activeScreen, setActiveScreen] = useState(0);

  const currentScreens = screens[activeSection];

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: "#0A0F1A",
      minHeight: "100vh",
      padding: 0,
      color: "#E2E8F0",
    }}>
      {/* Header */}
      <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid rgba(125,196,224,0.15)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#7DC4E0", textTransform: "uppercase", marginBottom: 6 }}>UI Wireframes & Mockups</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#fff", margin: "0 0 4px" }}>MedGo NEMT Platform</h1>
          <p style={{ fontSize: 13, color: "#64748B", margin: 0 }}>Interactive prototype by GS3 Solution LLC</p>
        </div>
      </div>

      {/* Section Tabs */}
      <div style={{ padding: "0 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#0D1220" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 0 }}>
          {[
            { id: "customer", label: "📱 Customer App", count: screens.customer.length },
            { id: "driver", label: "🚐 Driver App", count: screens.driver.length },
            { id: "admin", label: "💻 Admin Dashboard", count: screens.admin.length },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveSection(tab.id); setActiveScreen(0); }}
              style={{
                background: "none", border: "none",
                borderBottom: activeSection === tab.id ? "2px solid #7DC4E0" : "2px solid transparent",
                color: activeSection === tab.id ? "#7DC4E0" : "#64748B",
                padding: "14px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Screen Selector (if multiple) */}
      {currentScreens.length > 1 && (
        <div style={{ padding: "14px 24px 0" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 8 }}>
            {currentScreens.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveScreen(i)}
                style={{
                  background: activeScreen === i ? "#1E293B" : "transparent",
                  border: `1px solid ${activeScreen === i ? "#7DC4E0" : "#1E293B"}`,
                  color: activeScreen === i ? "#7DC4E0" : "#64748B",
                  padding: "6px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mockup Display */}
      <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{
            width: activeSection === "admin" ? "100%" : 320,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
          }}>
            {/* Screen title */}
            <div style={{ fontSize: 12, color: "#64748B", textAlign: "center", marginBottom: 10, letterSpacing: 1 }}>
              {currentScreens[activeScreen].title.toUpperCase()}
            </div>
            {currentScreens[activeScreen].render()}
          </div>
        </div>
      </div>

      {/* Feature Callouts */}
      <div style={{ padding: "20px 24px 32px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {activeSection === "customer" && [
            { icon: "⚡", title: "Instant Fare Quotes", desc: "Distance-based pricing with vehicle type multipliers" },
            { icon: "📍", title: "Real-Time GPS Tracking", desc: "Live driver location with ETA updates" },
            { icon: "💳", title: "Seamless Payments", desc: "Stripe integration with saved cards and auto-receipts" },
          ].map((f, i) => (
            <div key={i} style={{ background: "#111827", borderRadius: 10, padding: "16px", border: "1px solid #1E293B" }}>
              <div style={{ fontSize: 20, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: "#64748B", lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
          {activeSection === "driver" && [
            { icon: "📋", title: "Trip Queue", desc: "Accept/decline with full trip details and navigation" },
            { icon: "✍️", title: "Digital Signatures", desc: "E-signature capture at pickup and dropoff" },
            { icon: "💰", title: "Earnings Dashboard", desc: "Daily, weekly, monthly earnings with trip metrics" },
          ].map((f, i) => (
            <div key={i} style={{ background: "#111827", borderRadius: 10, padding: "16px", border: "1px solid #1E293B" }}>
              <div style={{ fontSize: 20, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: "#64748B", lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
          {activeSection === "admin" && [
            { icon: "🗺️", title: "Live Fleet Map", desc: "Real-time GPS positions of all active drivers" },
            { icon: "🤖", title: "AI-Assisted Dispatch", desc: "Auto-match drivers based on proximity and availability" },
            { icon: "📊", title: "Analytics & Reporting", desc: "Revenue, utilization, demand patterns, and financials" },
          ].map((f, i) => (
            <div key={i} style={{ background: "#111827", borderRadius: 10, padding: "16px", border: "1px solid #1E293B" }}>
              <div style={{ fontSize: 20, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: "#64748B", lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "16px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1.5 }}>GS3 SOLUTION LLC · CONFIDENTIAL · PREPARED FOR MEDGO LOGISTICS</div>
      </div>
    </div>
  );
}
