"use client";
export default function Home() {
  return (
    <main style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        Stylist AI
      </h1>

      <p style={{ marginTop: "12px", color: "#666" }}>
        Upload one photo. Learn what actually suits your body.
      </p>

      <form style={{ marginTop: "32px" }}>
        <label>
          Height (cm)
          <br />
          <input type="number" style={{ width: "100%", padding: "8px" }} />
        </label>

        <br /><br />

        <label>
          Weight (kg)
          <br />
          <input type="number" style={{ width: "100%", padding: "8px" }} />
        </label>

        <br /><br />

        <label>
          Upload full-body photo
          <br />
          <input type="file" />
        </label>

        <br /><br />

        <button
          type="submit"
          style={{
            padding: "10px 16px",
            background: "black",
            color: "white",
            borderRadius: "6px"
          }}
        >
          Get My Style Guide
        </button>
      </form>
    </main>
  );
}
