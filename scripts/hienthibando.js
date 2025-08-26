 const map = L.map('map').setView([16, 112], 5);

    L.tileLayer('https://api.maptiler.com/maps/hybrid/{z}/{x}/{y}.jpg?key=XcIBmv3W3LCZxfw86aQC', {
      attribution: '&copy; MapTiler & OpenStreetMap',
      maxZoom: 18
    }).addTo(map);

    const markerMap = {};
    let stationData = [];
    let yearLayer = null;

    fetch("Data/shpvn.geojson")
      .then(res => res.json())
      .then(data => {
        const layer = L.geoJSON(data, {
          style: { color: "blue", weight: 2, fillOpacity: 0.1 }
        }).addTo(map);
        map.fitBounds(layer.getBounds());
      });
 function showStationInfo(id) {
      const station = stationData.find(r => r.ID === id);
      const infoBox = document.getElementById('stationInfo');
      const content = document.getElementById('stationInfoContent');

      if (!station) {
        content.innerHTML = "<i>Không tìm thấy thông tin trạm.</i>";
      } else {
        content.innerHTML = `
          <p><strong>ID:</strong> ${station.ID}</p>
          <p><strong>Tên trạm:</strong> ${station.Vietnames_names}</p>
          <p><strong>Tỉnh:</strong> ${station.Province}</p>
          <p><strong>Độ cao:</strong> ${station.do_cao ? station.do_cao + " m" : "Không có dữ liệu"}</p>
          <p><strong>Khoảng cách tới biển:</strong> ${station.khoang_cach ? parseFloat(station.khoang_cach).toFixed(2) + " km" : "Không có dữ liệu"}</p>
        `;
      }

      infoBox.style.display = 'block';
    }

 function zoomToStation(id) {
      const marker = markerMap[id];
      if (marker) {
        map.setView(marker.getLatLng(), 12);
        marker.openPopup();
        showStationInfo(id);
      }
    }

 function zoomToStationByInput() {
      const id = document.getElementById('stationIdInput').value.trim();
      if (id && markerMap[id]) {
        zoomToStation(id);
        document.getElementById("stationGrid").style.display = "none";
        document.getElementById("provinceSelect").selectedIndex = 0;
      } else {
        alert("Không tìm thấy trạm với ID này!");
      }
    }
    // Đảm bảo sau khi gán các sự kiện xong
window.zoomToStation = zoomToStation;
window.zoomToStationByInput = zoomToStationByInput;

