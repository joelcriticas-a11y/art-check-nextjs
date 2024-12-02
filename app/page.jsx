import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Check the portrait before you buy</h1>
      <p>Forgers recycle photographs and portraits. A quick check can raise a flag.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Get a proper provenance report for any serious purchase.</small></p>
    </main>
  );
}
