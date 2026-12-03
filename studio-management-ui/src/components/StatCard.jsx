export default function StatCard({
    label,value
}) {
    return(
        <article>
            <strong>{value}</strong>
            <p>{label}</p>
        </article>
    );
}
// fonksiyon parametresindeki süslü parantezler props nesnesinden label ve value alanlarını alır.
// return içindeki süslü parantezleirn işi farklıdır javascript değerini jsx içine yerleştirilir.
// value sözcüğünü parantezsiz yazarsak ekranda sayı yerine value metni görülür. 
// article kartın kapsayıcısı strong sayının p ise açıklamanın bulunduğu html tag ıdır.
// bir önceki kartınıza özel class adları varsa bu tanıma taşıyın.