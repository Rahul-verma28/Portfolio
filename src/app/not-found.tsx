import Link from "next/link";

export const metadata = { title: "Off track — page not found" };

export default function NotFound() {
  return (
    <main className="notfound">
      <span className="mono tag">Red flag · 404</span>
      <h1 className="h-display notfound__title">Off <em>track</em></h1>
      <p>This page took a wrong turn. Head back to the pit lane.</p>
      <Link className="btn btn--lime" href="/"><span>Back to the grid →</span></Link>
    </main>
  );
}
