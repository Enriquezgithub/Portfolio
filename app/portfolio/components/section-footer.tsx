export default function SectionFooter() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-31">
      <div className="container mx-auto px-6 text-center">
        <p>
          &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
