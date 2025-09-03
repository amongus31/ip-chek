document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("ipInput");
  const button = document.getElementById("sorgulaBtn");
  const sonucDiv = document.getElementById("sonuc");

  // input boş değilse butonu aktif et
  input.addEventListener("input", () => {
    button.disabled = input.value.trim() === "";
  });

  button.addEventListener("click", () => {
    const ip = input.value.trim();
    if (!ip) return;

    const apiKey = "961157a5803f46469edf59774bdf4e31"; // senin key
    let url = `https://api.ipgeolocation.io/ipgeo?apiKey=${apiKey}&ip=${ip}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        const lat = data.latitude;
        const lon = data.longitude;
        const mapsLink =
          lat && lon
            ? `https://www.google.com/maps?q=${lat},${lon}`
            : "Bilgi yok";

        sonucDiv.innerHTML = `
          <p><strong>IP:</strong> ${data.ip}</p>
          <p><strong>Ülke:</strong> ${data.country_name}</p>
          <p><strong>Şehir:</strong> ${data.city}</p>
          <p><strong>Bölge:</strong> ${data.state_prov}</p>
          <p><strong>Mahalle:</strong> ${data.district || "Bilgi yok"}</p>
          <p><strong>ISP:</strong> ${data.isp || "Bilgi yok"}</p>
          <p><strong>Koordinat:</strong> ${
            lat && lon ? lat + ", " + lon : "Bilgi yok"
          }</p>
          <p><strong>Harita Linki:</strong> <a href="${mapsLink}" target="_blank">Google Maps'te Aç</a></p>
        `;
      })
      .catch(err => {
        sonucDiv.innerHTML = `<p style="color:red;">Hata: ${err}</p>`;
      });
  });
});
