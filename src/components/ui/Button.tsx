export default function Button({ children }) {
  return (
    <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition">
      {children}
    </button>
  )
}