import Top from "@icons/button_top.svg"

export default function TopButton() {
  const handleTop = () => {
    if (!window.scrollY) return
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      className="w-14 h-14 fixed bottom-8 right-8 p-4 rounded-lg bg-gray-100 border border-gray-200"
      onClick={handleTop}
    >
      <Top />
    </button>
  );
}
