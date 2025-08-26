function renderProvinceList() {
      const provinces = [...new Set(stationData.map(r => r.Province?.trim()))]
        .sort((a, b) => a.localeCompare(b, 'vi'));

      const select = document.getElementById('provinceSelect');
      select.innerHTML = '<option value="">-- Chọn tỉnh --</option>' +
        provinces.map(p => `<option value="${p}">${p}</option>`).join('');

      select.onchange = renderStationButtons;
    }
function renderStationButtons() {
      const province = document.getElementById('provinceSelect').value;
      const grid = document.getElementById('stationGrid');
      const infoBox = document.getElementById('stationInfo');

      grid.innerHTML = '';
      infoBox.style.display = 'none';

      if (!province) return;

      const stations = stationData.filter(r => r.Province === province);
      stations.forEach(station => {
        const btn = document.createElement("button");
        btn.textContent = station.ID;
        btn.onclick = () => {
          zoomToStation(station.ID);
          grid.style.display = "none";
          document.getElementById("provinceSelect").selectedIndex = 0;
        };
        grid.appendChild(btn);
      });

      grid.style.display = 'flex';
    }