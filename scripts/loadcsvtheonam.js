// // Bình thường dùng tốt nhưng không load được dữ liệu lớn
// document.getElementById("yearSelect").addEventListener("change", function () {
//   const year = this.value;
//   document.getElementById('stationInfo').style.display = 'none';
//   document.getElementById('stationInfoContent').innerHTML = '';
//   document.getElementById('stationGrid').innerHTML = '';
//   document.getElementById('stationGrid').style.display = 'none';
//   document.getElementById('provinceSelect').selectedIndex = 0;
//   document.getElementById('stationIdInput').value = '';
//   map.closePopup();

//   if (yearLayer) {
//     map.removeLayer(yearLayer);
//     yearLayer.clearLayers?.();
//     yearLayer = null;
//   }

//   if (!year) return;

//   const file = `Data/Metadata/data_${year}.csv`;

//   // ✅ Khai báo icon nhỏ
//   const smallIcon = L.icon({
//     iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//     iconSize: [10, 16],       // 👈 nhỏ hơn mặc định
//     iconAnchor: [5, 16],     // 👈 neo đáy icon đúng tọa độ
//     popupAnchor: [0, -16]     // 👈 popup hiển thị phía trên marker
//   });

//   fetch(file)
//     .then(res => res.text())
//     .then(csvText => {
//       Papa.parse(csvText, {
//         header: true,
//         skipEmptyLines: true,
//         complete: (results) => {
//           if (yearLayer) {
//             map.removeLayer(yearLayer);
//             yearLayer.clearLayers();
//             yearLayer = null;
//           }

//           stationData = results.data;
//           renderProvinceList();

//           yearLayer = L.layerGroup();
//           results.data.forEach(row => {
//             if (row.final_lat && row.final_lon) {
//               const lat = parseFloat(row.final_lat);
//               const lon = parseFloat(row.final_lon);

//               const popup = `
//                 <b>ID:</b> ${row.ID}<br>
//                 <b>Tên huyện:</b> ${row.Vietnames_names || "Không rõ"}<br>
//                 <b>Tỉnh:</b> ${row.Province || "Không rõ"}<br>
//                 <b>Độ cao:</b> ${row.do_cao ? row.do_cao + " m" : "Không có dữ liệu"}<br>
//                 <b>Khoảng cách tới biển:</b> ${row.khoang_cach ? parseFloat(row.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}
//               `;

//               // ✅ Gán icon nhỏ
//               const marker = L.marker([lat, lon], { icon: smallIcon }).bindPopup(popup);
//               markerMap[row.ID] = marker;
//               yearLayer.addLayer(marker);
//             }
//           });

//           map.addLayer(yearLayer);
//         }
//       });
//     })
//     .catch(err => {
//       alert("Không tải được dữ liệu cho năm " + year);
//       console.error(err);
//     });
// });




// // Cách mới, dùng fetch có thêm tùy chọn no-store để tránh lỗi cache, và thêm xử lý lỗi fetch
// document.getElementById("yearSelect").addEventListener("change", function () {
//   const year = this.value;
//   document.getElementById('stationInfo').style.display = 'none';
//   document.getElementById('stationInfoContent').innerHTML = '';
//   document.getElementById('stationGrid').innerHTML = '';
//   document.getElementById('stationGrid').style.display = 'none';
//   document.getElementById('provinceSelect').selectedIndex = 0;
//   document.getElementById('stationIdInput').value = '';
//   map.closePopup();

//   if (yearLayer) {
//     map.removeLayer(yearLayer);
//     yearLayer.clearLayers?.();
//     yearLayer = null;
//   }

//   if (!year) return;

//   const file = `Data/Metadata/data_${year}.csv`;

//   const smallIcon = L.icon({
//     iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//     iconSize: [10, 16],
//     iconAnchor: [5, 16],
//     popupAnchor: [0, -16]
//   });

//   // ✅ Dùng fetch có thêm tùy chọn no-store để tránh lỗi cache
//   fetch(new Request(file, { cache: "no-store" }))
//     .then(res => {
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       return res.text();
//     })
//     .then(csvText => {
//       Papa.parse(csvText, {
//         header: true,
//         skipEmptyLines: true,
//         complete: (results) => {
//           if (yearLayer) {
//             map.removeLayer(yearLayer);
//             yearLayer.clearLayers();
//             yearLayer = null;
//           }

//           stationData = results.data;
//           renderProvinceList();

//           yearLayer = L.layerGroup();

//           results.data.forEach(row => {
//             const lat = parseFloat(row.final_lat);
//             const lon = parseFloat(row.final_lon);

//             if (!isNaN(lat) && !isNaN(lon)) {
//               const popup = `
//                 <b>ID:</b> ${row.ID}<br>
//                 <b>Tên huyện:</b> ${row.Vietnames_names || "Không rõ"}<br>
//                 <b>Tỉnh:</b> ${row.Province || "Không rõ"}<br>
//                 <b>Độ cao:</b> ${row.do_cao ? row.do_cao + " m" : "Không có dữ liệu"}<br>
//                 <b>Khoảng cách tới biển:</b> ${row.khoang_cach ? parseFloat(row.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}
//               `;

//               const marker = L.marker([lat, lon], { icon: smallIcon }).bindPopup(popup);
//               markerMap[row.ID] = marker;
//               yearLayer.addLayer(marker);
//             }
//           });

//           map.addLayer(yearLayer);
//         },
//         error: (err) => {
//           console.error("Lỗi khi parse CSV:", err);
//         }
//       });
//     })
//     .catch(err => {
//       alert("Không tải được dữ liệu cho năm " + year);
//       console.error("Fetch lỗi:", err);
//     });
// });






// Cách mới, có dùng clustering để gom nhóm các marker lại, giúp load nhanh hơn và nhìn bản đồ đỡ rối hơn
document.getElementById("yearSelect").addEventListener("change", function () {
  const year = this.value;
  document.getElementById('stationInfo').style.display = 'none';
  document.getElementById('stationInfoContent').innerHTML = '';
  document.getElementById('stationGrid').innerHTML = '';
  document.getElementById('stationGrid').style.display = 'none';
  document.getElementById('provinceSelect').selectedIndex = 0;
  document.getElementById('stationIdInput').value = '';
  map.closePopup();

  if (yearLayer) {
    map.removeLayer(yearLayer);
    yearLayer.clearLayers?.();
    yearLayer = null;
  }

  if (!year) return;

  const file = `Data/Metadata/data_${year}.csv`;

  const smallIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [10, 16],
    iconAnchor: [5, 16],
    popupAnchor: [0, -16]
  });

  // ✅ Dùng fetch có thêm tùy chọn no-store để tránh lỗi cache
  fetch(new Request(file, { cache: "no-store" }))
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      return res.text();
    })
    .then(csvText => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (yearLayer) {
            map.removeLayer(yearLayer);
            yearLayer.clearLayers?.();
            yearLayer = null;
          }

          stationData = results.data;
          renderProvinceList();

          // ✅ Gom theo Province
          const provinceClusters = {};

          results.data.forEach(row => {
            const lat = parseFloat(row.final_lat);
            const lon = parseFloat(row.final_lon);
            const province = row.Province?.trim();

            if (!isNaN(lat) && !isNaN(lon) && province) {
              // Nếu chưa có cluster cho tỉnh thì tạo mới
              if (!provinceClusters[province]) {
                provinceClusters[province] = L.markerClusterGroup();
              }

              const popup = `
                <b>ID:</b> ${row.ID}<br>
                <b>Tên trạm:</b> ${row.Vietnames_names || "Không rõ"}<br>
                <b>Tỉnh:</b> ${province}<br>
                <b>Độ cao:</b> ${row.do_cao ? row.do_cao + " m" : "Không có dữ liệu"}<br>
                <b>Khoảng cách tới biển:</b> ${row.khoang_cach ? parseFloat(row.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}
              `;

              const marker = L.marker([lat, lon], { icon: smallIcon }).bindPopup(popup);
              markerMap[row.ID] = marker;
              provinceClusters[province].addLayer(marker);
            }
          });

          // ✅ Tạo layer chung chứa tất cả các cụm marker của các tỉnh
          yearLayer = L.layerGroup();
          Object.values(provinceClusters).forEach(cluster => {
            yearLayer.addLayer(cluster);
          });

          map.addLayer(yearLayer);
        },
        error: (err) => {
          console.error("Lỗi khi parse CSV:", err);
        }
      });
    })
    .catch(err => {
      alert("Không tải được dữ liệu cho năm " + year);
      console.error("Fetch lỗi:", err);
    });
});


