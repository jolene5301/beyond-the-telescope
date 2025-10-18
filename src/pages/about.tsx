export default function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-4 text-3xl font-bold text-white">About the Author</h1>
      <p className="text-zinc-300 leading-relaxed">
        Driven by a lifelong curiosity about the cosmos, Minh Chau created this app 
        to make astronomy more accessible and engaging. Growing up in Hanoi, she 
        cultivated a deep interest in planetary science, astrophysics, and space 
        exploration. Through a blend of research, visual design, and interactive 
        features, Chau aims to bridge science and imagination, helping users explore 
        the Solar System and beyond with clarity, curiosity, and wonder.
      </p>

      {/* Optional: add a small card with contact links */}
      <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-4">
        <ul className="space-y-2 text-zinc-300">
          <li><strong>Email:</strong> tranminhchau.a5@gmail.com</li>
          <li><strong>Phone number:</strong> (+84) 944 790866</li>
          <li></li>
        </ul>
      </div>
    </main>
  );
}
