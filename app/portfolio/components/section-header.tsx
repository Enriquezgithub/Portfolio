export default function SectionHeader() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Clickable title that scrolls to top */}
        <a
          href="#home"
          className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition"
        >
          My Portfolio
        </a>

        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
