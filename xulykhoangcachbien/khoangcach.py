import pandas as pd
import geopandas as gpd

# 1. Đọc file trạm quan trắc (có cột final_lat, final_lon)
df = pd.read_csv("xulydocao/Caodo2050.csv")
gdf_stations = gpd.GeoDataFrame(
    df,
    geometry=gpd.points_from_xy(df.final_lon, df.final_lat),
    crs="EPSG:4326"
)

# 2. Đọc shapefile đường bờ biển toàn cầu từ thư mục "Đường bờ biển"
coastline = gpd.read_file("Data/Đường bờ biển/ne_10m_coastline.shp")

# 3. Đổi hệ tọa độ sang UTM phù hợp (ví dụ: UTM zone 48N cho miền Trung Việt Nam, epsg=32648)
gdf_stations = gdf_stations.to_crs(epsg=32648)
coastline = coastline.to_crs(epsg=32648)

# Gộp toàn bộ đường bờ biển thành một đối tượng hình học duy nhất
coastline = coastline[coastline.is_valid & (~coastline.is_empty)]
coast_geom = coastline.union_all()

# 5. Tính khoảng cách từ mỗi trạm đến đường bờ biển (đơn vị mét, chia 1000 ra km)
gdf_stations["khoang_cach"] = gdf_stations.geometry.apply(lambda x: x.distance(coast_geom) / 1000)

# 6. Xuất ra file CSV mới
gdf_stations.drop(columns='geometry').to_csv("Data/Metadata/data_2050.csv", index=False)
