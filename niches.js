// KHO NGÁCH KENMMO — Nguyễn Tuấn Hưng / KENMMO
// 6 ngách đầu tiên là 6 ngách đại diện hiện mặc định (đủ 5 nhóm, không trùng lặp).
const NICHES = [
  // --- 6 NGÁCH ĐẠI DIỆN HIỆN MẶC ĐỊNH ---
  { name: "Lửng mật đại chiến", group: "dauthu", desc: "Honey badger đối đầu kẻ săn mồi — nhịp cắt nhanh, kịch tính, không gore.", spec: "Short · Đấu thú", intro: "", links: ["https://claude.ai/artifact/WGk68kedJibE7rwvaqJ2HM#lenh-gpt"] },
  { name: "KPop Demon Hunters", group: "hoathinh", desc: "Series bí ẩn KPop Demon Hunters, khoá nhân vật bằng ảnh tham chiếu.", spec: "Hoạt hình · Nano Banana", intro: "", links: ["https://claude.ai/artifact/2cBzRVke7PN4YQSrBptvsH"] },
  { name: "Động vật hoang dã", group: "dauthu", desc: "Thế giới hoang dã điện ảnh — săn mồi, sinh tồn, đấu thú 3 phút AI-only.", spec: "Video dài · Muse", intro: "", links: ["https://claude.ai/artifact/RHxJy47qdLgXwhWsSoFuqc"] },
  { name: "Short DIY sân vườn", group: "short", desc: "DIY công trình thật / sân vườn — khoá góc máy cố định, timelapse mượt.", spec: "Short 30s · 2×15s", intro: "", links: ["https://claude.ai/artifact/LZXLpiDHTRR9N2JhYLZj6z#samples"] },
  { name: "ASMR xây dựng & dọn dẹp mô hình mini", group: "asmr", desc: "Thi công, dọn dẹp mô hình tí hon — chi tiết tỉ mỉ, âm thanh gây nghiện.", spec: "Short · ASMR", intro: "", links: ["https://claude.ai/artifact/KQ7HzSKzZvt7aM3Um2EqBk"] },
  { name: "Tạo đồ vật bằng gỗ", group: "diy", desc: "Wooden Master — chế tác máy bay, siêu xe bằng gỗ thủ công từng công đoạn.", spec: "Short · Text Anchor", intro: "", links: ["https://claude.ai/artifact/TYXUwRWdCK8zNNaAheL6e9"] },

  // --- 12 NGÁCH CÒN LẠI (BẤM "XEM THÊM" ĐỂ MỞ) ---
  { name: "Sonic vs Shadow", group: "hoathinh", desc: "Đường đua tốc độ Sonic & Shadow, kỹ xảo điện ảnh 3D.", spec: "Hoạt hình · Ảnh tham chiếu", intro: "", links: ["https://claude.ai/artifact/FLpqBqL4kdHemHbN8fvLP8#buoc-2"] },
  { name: "Mario vs Bowser", group: "hoathinh", desc: "Phiêu lưu Mario đại chiến Bowser, rồng lửa & đua thần tốc.", spec: "Hoạt hình · Ảnh tham chiếu", intro: "", links: ["https://claude.ai/artifact/8QLCPs3TUfctato9k7Ktfz"] },
  { name: "Short video đại dương", group: "short", desc: "Sinh vật biển & thế giới dưới nước, hình ảnh trong trẻo, cuốn hút.", spec: "Short 30s · Omni 1.2", intro: "", links: ["https://claude.ai/artifact/Wz24bR61vpziqJiHhnNYjM#quytrinh"] },
  { name: "4 Cô gái Ấn Độ", group: "hoathinh", desc: "Series 4 cô gái Ấn Độ — khoá nhân vật xuyên suốt nhiều tập.", spec: "Phim dài · Flow Agent", intro: "", links: ["https://claude.ai/artifact/TrZvQEWniRRDnbE3pLwNpR"] },
  { name: "Hoạt hình Ấn Độ", group: "hoathinh", desc: "Phim hoạt hình phong cách Ấn Độ, cốt truyện gia đình cảm động.", spec: "Phim dài · Flow Agent", intro: "", links: ["https://claude.ai/artifact/3p7ktpV8sfpnUsKfvtL2NA"] },
  { name: "Hoạt hình Ấn Độ · Bản 2", group: "hoathinh", desc: "Quy trình mở rộng thứ 2 cho ngách phim hoạt hình Ấn Độ.", spec: "Phim dài · Flow Agent", intro: "", links: ["https://claude.ai/artifact/EZJvuYAuaDJwPmKuwPiPL8"] },
  { name: "Lửng mật · Bản 2", group: "dauthu", desc: "Phiên bản quy trình thứ 2 cho ngách lửng mật, tối ưu kịch bản & prompt.", spec: "Short · Đấu thú", intro: "", links: ["https://claude.ai/artifact/4Nse47VK8WvjHNgJv3gQJY"] },
  { name: "Short chim ăn quả", group: "asmr", desc: "ASMR động vật ăn trái cây — máy tĩnh, âm thanh tự nhiên sống động.", spec: "Short · ASMR", intro: "", links: ["https://claude.ai/artifact/BNKVPnsmKErSmFNCsCNThe#pgen"] },
  { name: "Short vòng đời cây", group: "short", desc: "Timelapse cây mọc từ hạt đến đơm hoa kết trái, khoá góc máy.", spec: "Short · Timelapse", intro: "", links: ["https://claude.ai/artifact/13ZcZtmFiQmhpYFxqXgpQo"] },
  { name: "Quy trình trồng hoa đến lúc nở", group: "short", desc: "Eco Garden Hack — từ gieo hạt đến lúc hoa bung nở rực rỡ.", spec: "Short · Flow Extend", intro: "", links: ["https://claude.ai/artifact/XSbMtihhQ3b6rRUrJNfxbs"] },
  { name: "Làm nước hoa quả", group: "asmr", desc: "ASMR ép nước trái cây tươi — màu sắc bắt mắt, âm thanh đã tai.", spec: "Short · ASMR", intro: "", links: ["https://claude.ai/artifact/TfGGbhe7kHA9iS7KYuU2qr"] },
  { name: "Chai thuỷ tinh lăn xuống bậc thang", group: "asmr", desc: "Glass jar rolling down stairs — ASMR vỡ thuỷ tinh thư giãn.", spec: "Short · ASMR", intro: "", links: ["https://claude.ai/artifact/St3bkM2YDCcaFK3b1vmGcr"] },
];

const NICHE_GROUPS = {
  all: "Tất cả", short: "Short", asmr: "ASMR", dauthu: "Đấu thú", hoathinh: "Hoạt hình / Phim", diy: "DIY & Chế tác"
};

(function renderNiches() {
  const grid = document.getElementById('niche-grid');
  const filters = document.getElementById('niche-filters');
  const count = document.getElementById('niche-count');
  const moreWrap = document.getElementById('niche-more-wrap');
  const moreBtn = document.getElementById('niche-more-btn');
  if (!grid) return;

  const PREVIEW_LIMIT = 6;
  let activeGroup = 'all';
  let expanded = false;

  grid.innerHTML = NICHES.map((n, i) => {
    const links = n.links.filter(Boolean);
    const btns = links.length
      ? links.map((u, k) => `<a class="btn-sm niche-go" href="${u}" target="_blank" rel="noopener">${links.length > 1 ? 'Quy trình ' + (k + 1) : 'Xem quy trình'} ↗</a>`).join('')
      : `<span class="btn-sm text-dim">Đang cập nhật</span>`;
    const intro = n.intro ? `<a class="btn-sm niche-intro" href="${n.intro}" target="_blank" rel="noopener">Giới thiệu</a>` : '';
    return `
      <article class="niche-card reveal" data-group="${n.group}">
        <div class="niche-top">
          <span class="niche-tag">${NICHE_GROUPS[n.group]}</span>
          <span class="niche-no">#${String(i + 1).padStart(2, '0')}</span>
        </div>
        <h3>${n.name}</h3>
        <p>${n.desc}</p>
        <div class="niche-bottom">
          <span class="niche-spec">${n.spec}</span>
          <div class="niche-foot">${intro}${btns}</div>
        </div>
      </article>`;
  }).join('');

  if (count) count.textContent = NICHES.length;

  function applyVisibility() {
    const cards = Array.from(grid.querySelectorAll('.niche-card'));
    const matching = cards.filter(c => activeGroup === 'all' || c.dataset.group === activeGroup);
    const limit = (!expanded && matching.length > PREVIEW_LIMIT) ? PREVIEW_LIMIT : matching.length;

    cards.forEach(c => { c.style.display = 'none'; });
    matching.forEach((c, idx) => {
      if (idx < limit) {
        c.style.display = '';
        c.classList.add('show');
      }
    });

    if (moreWrap && moreBtn) {
      const hiddenCount = matching.length - PREVIEW_LIMIT;
      if (hiddenCount > 0) {
        moreWrap.style.display = 'flex';
        moreBtn.innerHTML = expanded
          ? `<span>Thu gọn kho ngách</span><span class="niche-more-arrow">↑</span>`
          : `<span>Xem thêm ${hiddenCount} ngách khác</span><span class="niche-more-arrow">↓</span>`;
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      expanded = !expanded;
      applyVisibility();
      if (!expanded) {
        const sec = document.getElementById('niches');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (filters) {
    filters.innerHTML = Object.entries(NICHE_GROUPS).map(([k, v]) => {
      const c = k === 'all' ? NICHES.length : NICHES.filter(n => n.group === k).length;
      return `<button data-g="${k}" class="${k === 'all' ? 'on' : ''}">${v} <small>${c}</small></button>`;
    }).join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      activeGroup = b.dataset.g;
      expanded = false;
      applyVisibility();
    });
  }

  applyVisibility();
})();
