export default function Footer() {
  return (
    <footer className="bg-[#141110] py-8 text-[#c9beb8]">
      <div className="wrap flex flex-wrap justify-between gap-3">
        <p>© {new Date().getFullYear()} Naveen K</p>
        <p>Madurai, Tamil Nadu, India</p>
      </div>
    </footer>
  );
}
