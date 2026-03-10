export default function Message() {
  const messages = Array(4).fill({ name: 'Daiki Soneta', time: '12:00', text: 'Lorem Ipsum is simply dummy text of the printing and dummy text of the' });
  return (
    <div className="bg-[#0d0d0d] rounded-xl p-4 text-white">
      <h3 className="text-xl font-bold mb-4">Kata & Doa Mereka</h3>
      <ul className="space-y-4">
        {messages.map((msg, index) => (
          <li key={index} className="text-sm border-b border-gray-700 pb-2">
            <div className="text-gray-400 text-xs">{msg.name} • Hadir • {msg.time}</div>
            <p>{msg.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}