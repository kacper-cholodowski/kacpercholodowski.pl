/** Logotyp: monogram KC z zieloną kropką + imię i nazwisko w dwóch linijkach */
export default function Brand({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden className={`font-display font-extrabold leading-none tracking-[-0.12em] ${lg ? "text-[2.6rem]" : "text-[1.9rem] sm:text-[2.15rem]"}`}>
        KC<span className="text-sage">.</span>
      </span>
      <span className={`font-extrabold uppercase leading-[1.6] tracking-[0.18em] ${lg ? "text-[0.68rem]" : "text-[0.56rem] sm:text-[0.6rem]"}`}>
        Kacper<br />Chołodowski
      </span>
    </span>
  );
}
