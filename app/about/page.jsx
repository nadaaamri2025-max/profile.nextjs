export default function About() {

  return (
    <div style={{ padding: "40px" }}>
      <h1>About Me</h1>
      <Image src="/nada.jpg" width={200} height={200} alt="profile" />

      <p>
        Hello! I'm a web developer passionate about building modern web
        applications using React and Next.js.
      </p>

      <p>
        I enjoy creating clean UI, solving problems, and learning new
        technologies.
      </p>
    </div>
  );
}import Image from "next/image";

