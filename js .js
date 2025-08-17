function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    alert("Brauzeringiz geolokatsiyani qo‘llab-quvvatlamaydi.");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  document.getElementById("latitude").textContent = lat;
  document.getElementById("longitude").textContent = lon;

  // IP va boshqa ma'lumotlar uchun API chaqiruv
  fetch('https://ipapi.co/json/')
    .then(response => response.json())
    .then(data => {
      document.getElementById("ip").textContent = data.ip;
      document.getElementById("country").textContent = data.country_name;
      document.getElementById("city").textContent = data.city;
      document.getElementById("isp").textContent = data.org;

      const fullInfo = `
        IP: ${data.ip}
        Mamlakat: ${data.country_name}
        Shahar: ${data.city}
        Provayder: ${data.org}
        Kenglik: ${lat}
        Uzunlik: ${lon}
      `;
      document.querySelector("textarea").value = fullInfo;
    });
}

function showError(error) {
  switch(error.code) {
    case error.PERMISSION_DENIED:
      alert("Foydalanuvchi geolokatsiyaga ruxsat bermadi.");
      break;
    case error.POSITION_UNAVAILABLE:
      alert("Joylashuv ma'lumotlari mavjud emas.");
      break;
    case error.TIMEOUT:
      alert("So‘rov vaqti tugadi.");
      break;
    case error.UNKNOWN_ERROR:
      alert("Noma'lum xato yuz berdi.");
      break;
  }
}
