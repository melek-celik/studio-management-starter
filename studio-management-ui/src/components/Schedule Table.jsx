export default function ScheduleTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Saat</th> <th>Ders</th>
          <th>Salon</th> <th>Eğitmen</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.id}>
            <td>{s.time}</td> <td>{s.lesson}</td>
            <td>{s.room}</td> <td>{s.trainer}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
// map her layıt için fonksiyon çalıştırır. key aynı liste içindeki satırı güncellemeler arasında tanıtır.
// s bu turda işlenen tek oturum nesnesidir.
// s yerine session yazabilirdik.önemli olan aynı adı bütün alan erişimleirnde kullanmak ok işaretinin sağındaki parantez jsx satırını doğrudan döndürür.
// her td bir veri hücresidir. ve sırası başlıklarının sırasıyla eşleşmelidir. key için her kayıtta farklı ve zaman içine aynı kalan id kullanırız. bu değer tabloya ayrıca basılmaz.