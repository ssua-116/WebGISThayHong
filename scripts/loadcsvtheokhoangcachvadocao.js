
// Khai báo icon smallIcon ở ngoài hàm filterMarkers, để tạo 1 lần dùng lại
const smallIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [10, 16],
  iconAnchor: [5, 16],
  popupAnchor: [0, -16]
});

document.getElementById("distanceRange").addEventListener("input", filterMarkers);
document.getElementById("elevationMin").addEventListener("input", filterMarkers);
document.getElementById("elevationMax").addEventListener("input", filterMarkers);

function filterMarkers() {
  const distanceLimit = parseFloat(document.getElementById("distanceRange").value);
  const elevationMin = parseFloat(document.getElementById("elevationMin").value);
  const elevationMax = parseFloat(document.getElementById("elevationMax").value);

  document.getElementById("distanceValue").textContent = distanceLimit;
  document.getElementById("elevationMinValue").textContent = elevationMin;
  document.getElementById("elevationMaxValue").textContent = elevationMax;

  if (!stationData.length || !yearLayer) return;

  yearLayer.clearLayers(); // Xóa toàn bộ marker cũ

  stationData.forEach(row => {
    if (row.final_lat && row.final_lon) {
      const lat = parseFloat(row.final_lat);
      const lon = parseFloat(row.final_lon);
      const elevation = parseFloat(row.do_cao || 0);
      const distance = parseFloat(row.khoang_cach || 0);

      if (distance <= distanceLimit && elevation >= elevationMin && elevation <= elevationMax) {
        const popup = `
          <b>ID:</b> ${row.ID}<br>
          <b>Tên trạm:</b> ${row.Vietnames_names || "Không rõ"}<br>
          <b>Tỉnh:</b> ${row.Province || "Không rõ"}<br>
          <b>Độ cao:</b> ${row.do_cao ? row.do_cao + " m" : "Không có dữ liệu"}<br>
          <b>Khoảng cách tới biển:</b> ${row.khoang_cach ? parseFloat(row.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}
        `;

        // Tạo marker với icon nhỏ
        const marker = L.marker([lat, lon], { icon: smallIcon }).bindPopup(popup);
        markerMap[row.ID] = marker;
        yearLayer.addLayer(marker);
      }
    }
  });
}

// const smallIcon = L.icon({
//   iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   iconSize: [10, 16],
//   iconAnchor: [5, 16],
//   popupAnchor: [0, -16]
// });

// document.getElementById("distanceRange").addEventListener("input", filterMarkers);
// document.getElementById("elevationMin").addEventListener("input", filterMarkers);
// document.getElementById("elevationMax").addEventListener("input", filterMarkers);

// function filterMarkers() {
//   const distanceLimit = parseFloat(document.getElementById("distanceRange").value);
//   const elevationMin = parseFloat(document.getElementById("elevationMin").value);
//   const elevationMax = parseFloat(document.getElementById("elevationMax").value);

//   document.getElementById("distanceValue").textContent = distanceLimit;
//   document.getElementById("elevationMinValue").textContent = elevationMin;
//   document.getElementById("elevationMaxValue").textContent = elevationMax;

//   if (!stationData.length || !yearLayer) return;

//   yearLayer.clearLayers(); // Xóa marker cũ

//   const provinceClusters = {}; // Gom trạm theo tỉnh, mỗi tỉnh dùng MarkerClusterGroup

//   stationData.forEach(row => {
//     if (row.final_lat && row.final_lon) {
//       const lat = parseFloat(row.final_lat);
//       const lon = parseFloat(row.final_lon);
//       const elevation = parseFloat(row.do_cao || 0);
//       const distance = parseFloat(row.khoang_cach || 0);

//       if (distance <= distanceLimit && elevation >= elevationMin && elevation <= elevationMax) {
//         const popup = `
//           <b>ID:</b> ${row.ID}<br>
//           <b>Tên trạm:</b> ${row.Vietnames_names || "Không rõ"}<br>
//           <b>Tỉnh:</b> ${row.Province || "Không rõ"}<br>
//           <b>Độ cao:</b> ${row.do_cao ? row.do_cao + " m" : "Không có dữ liệu"}<br>
//           <b>Khoảng cách tới biển:</b> ${row.khoang_cach ? parseFloat(row.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}
//         `;

//         const marker = L.marker([lat, lon], { icon: smallIcon }).bindPopup(popup);
//         markerMap[row.ID] = marker;

//         const province = row.Province || "Không rõ";
//         if (!provinceClusters[province]) {
//           provinceClusters[province] = L.markerClusterGroup(); // Tạo cluster mới nếu chưa có
//         }
//         provinceClusters[province].addLayer(marker);
//       }
//     }
//   });

//   // Thêm các cluster vào yearLayer
//   for (const province in provinceClusters) {
//     yearLayer.addLayer(provinceClusters[province]);
//   }
// }
