(function () {
  const style = document.createElement("style");
  style.textContent = `
    #snackbar p { font-weight: 600 !important; margin: 0; }
    #snackbar {
      visibility: hidden;
      min-width: fit-content;
      background-image: url('https://situssukses.com/nagabarmob.jpg');
      color: gold;
      text-align: center;
      border-radius: 10px;
      padding: 3px;
      position: fixed;
      z-index: 1000;
      left: 45%;
      bottom: 50px;
      font-size: 11px;
    }
    #snackbar.show {
      visibility: visible;
      animation: fadein 0.5s, fadeout 0.5s 2.5s;
    }
    @keyframes fadein {
      from { bottom: 0; opacity: 0; }
      to { bottom: 30px; opacity: 1; }
    }
    @keyframes fadeout {
      from { bottom: 30px; opacity: 1; }
      to { bottom: 0; opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  const snackbar = document.createElement("div");
  snackbar.id = "snackbar";
  const p = document.createElement("p");
  p.id = "withdraw";
  snackbar.appendChild(p);
  document.body.appendChild(snackbar);

  function makeRandomText(len) {
    const chars = "abcdefghijklmnopqrstuvwxyz";
    let txt = "";
    for (let i = 0; i < len; i++) {
      txt += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return txt;
  }

  function formatRupiah(num) {
    return (Math.floor(num / 1000) * 1000).toLocaleString("id-ID");
  }

  function getMonthName(m) {
    const monthNames = [
      "Januari","Februari","Maret","April","Mei","Juni",
      "Juli","Agustus","September","Oktober","November","Desember"
    ];
    return monthNames[m];
  }

  function showNotification() {
    const angkaAcak = Math.floor(Math.random() * (10001 - 50) + 50);
    const hurufAcak = makeRandomText(8);
    const hurufDepan = hurufAcak.substring(1, 2);
    const hurufBelakang = hurufAcak.substring(6);
    const nominal = formatRupiah(angkaAcak * 1000);

    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    const minuteOffset = Math.floor(Math.random() * 60);
    if (hour > 0 && minuteOffset > minute) {
      hour -= 1;
      minuteOffset -= 60;
    }
    minute -= minuteOffset;
    if (minute < 0) minute += 60;

    const dayNames = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const day = dayNames[now.getDay()];
    const tanggal = now.getDate() + " " + getMonthName(now.getMonth());
    const formattedTime = hour + ":" + (minute < 10 ? "0" : "") + minute;

    const baris = `Selamat ( ID : ${hurufDepan}***${hurufBelakang} ) Berhasil Withdraw Rp ${nominal} <br> pada ${day}, ${tanggal} jam ${formattedTime} WIB.`;

    p.innerHTML = baris;
    snackbar.classList.add("show");
    setTimeout(() => snackbar.classList.remove("show"), 3000);
  }

  showNotification();
  setInterval(showNotification, 5000);
})();
