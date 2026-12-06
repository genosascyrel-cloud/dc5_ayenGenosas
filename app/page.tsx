import Link from "next/link";
export default function Home() {
  return (
    <main>
      <h1>I am Cyrel Genosas</h1>

      <p>I am an IT student who is interested in learning programming and web development.</p>
      <p> I enjoy creating simple websites and working on different projects.</p>

      <Link
        href="/projects"
        className="mt-4 inline-block underline"
      >
        See my projects
      </Link>
    </main>
  );
}
