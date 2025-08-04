export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white bg-opacity-90 backdrop-blur-sm z-10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo (text or image) */}
        <div className="text-2xl font-bold text-gray-800">Tipsy Oak</div>
        {/* Navigation Links */}
        <div className="space-x-6 text-gray-800 font-medium">
          <a href="#home" className="hover:text-red-600">Home</a>
          <a href="#products" className="hover:text-red-600">Products</a>
          <a href="#contact" className="hover:text-red-600">Contact</a>
        </div>
      </nav>
    </header>
  )
}